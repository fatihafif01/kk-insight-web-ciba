/*
# Secure role assignments, account approval, and scoped news approval

1. Purpose
- Prevent users from changing their own role or approval status through the browser.
- Add a secure approval action for KK Insight to approve new portal accounts.
- Keep PPM as a full news CRUD role without granting PPM approval authority.
- Ensure Sub KK can approve only pending news belonging to its own Sub-KK.
- Keep Kepala Lab limited to news inside its assigned laboratory.

2. Security changes
- Profile privilege columns are no longer client-writable after signup.
- Account approval is performed through a SECURITY DEFINER function that checks the caller.
- News approval checks the current authenticated role, ownership scope, and pending status.
- Existing data is preserved; no tables or columns are dropped.
*/

ALTER TABLE public.profiles
  ALTER COLUMN approval_status SET DEFAULT 'pending';

REVOKE INSERT, UPDATE, DELETE ON public.profiles FROM authenticated;
GRANT INSERT (full_name, role, research_group_id, lab_id) ON public.profiles TO authenticated;
GRANT UPDATE (full_name) ON public.profiles TO authenticated;

DROP POLICY IF EXISTS "profiles_insert" ON public.profiles;
CREATE POLICY "profiles_insert" ON public.profiles FOR INSERT
TO authenticated
WITH CHECK (
  auth.uid() = user_id
  AND approval_status = 'pending'
  AND approved_at IS NULL
  AND approved_by IS NULL
);

DROP POLICY IF EXISTS "profiles_update" ON public.profiles;
CREATE POLICY "profiles_update" ON public.profiles FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.fn_approve_profile(
  p_profile_id uuid,
  p_approved boolean
)
RETURNS public.profiles
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_actor_role text;
  v_profile public.profiles;
BEGIN
  SELECT role INTO v_actor_role
  FROM public.profiles
  WHERE user_id = auth.uid() AND approval_status = 'approved'
  LIMIT 1;

  IF v_actor_role IS DISTINCT FROM 'kk_insight' THEN
    RAISE EXCEPTION 'Not authorized';
  END IF;

  UPDATE public.profiles
  SET approval_status = CASE WHEN p_approved THEN 'approved' ELSE 'rejected' END,
      approved_at = CASE WHEN p_approved THEN now() ELSE NULL END,
      approved_by = CASE WHEN p_approved THEN auth.uid() ELSE NULL END
  WHERE id = p_profile_id
    AND approval_status = 'pending'
  RETURNING * INTO v_profile;

  IF v_profile IS NULL THEN
    RAISE EXCEPTION 'Profile not found or already processed';
  END IF;
  RETURN v_profile;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.fn_approve_profile(uuid, boolean) FROM anon;
GRANT EXECUTE ON FUNCTION public.fn_approve_profile(uuid, boolean) TO authenticated;

CREATE OR REPLACE FUNCTION public.fn_approve_news(
  p_news_id uuid,
  p_approved boolean,
  p_rejection_note text DEFAULT NULL
)
RETURNS public.news
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_news public.news;
  v_profile public.profiles;
BEGIN
  SELECT * INTO v_profile FROM public.profiles
  WHERE user_id = auth.uid() AND approval_status = 'approved'
  LIMIT 1;
  IF v_profile IS NULL OR v_profile.role NOT IN ('kk_insight', 'sub_kk') THEN
    RAISE EXCEPTION 'Not authorized';
  END IF;

  SELECT * INTO v_news FROM public.news WHERE id = p_news_id;
  IF v_news IS NULL OR v_news.status IS DISTINCT FROM 'pending' THEN
    RAISE EXCEPTION 'News is not pending';
  END IF;
  IF v_profile.role = 'sub_kk' AND v_profile.research_group_id IS DISTINCT FROM v_news.research_group_id THEN
    RAISE EXCEPTION 'Not authorized';
  END IF;

  UPDATE public.news
  SET status = CASE WHEN p_approved THEN 'approved' ELSE 'rejected' END,
      rejection_note = CASE WHEN p_approved THEN NULL ELSE NULLIF(trim(COALESCE(p_rejection_note, '')), '') END,
      approved_by = CASE WHEN p_approved THEN auth.uid() ELSE NULL END,
      approved_at = CASE WHEN p_approved THEN now() ELSE NULL END,
      updated_at = now()
  WHERE id = p_news_id
  RETURNING * INTO v_news;
  RETURN v_news;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.fn_approve_news(uuid, boolean, text) FROM anon;
GRANT EXECUTE ON FUNCTION public.fn_approve_news(uuid, boolean, text) TO authenticated;
