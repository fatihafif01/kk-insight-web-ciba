/*
# News portal, PPM role, and scoped approval access

1. New columns
- `profiles.approval_status`: account lifecycle state (`pending`, `approved`, `rejected`).
- `profiles.approved_at`: timestamp when an account becomes active.
- `profiles.approved_by`: approved account identifier.

2. New table
- `news`: one consistent content template for Penelitian, Abdimas, Inovasi, and Mitra Industri.
- Includes title, summary, body, category, cover image path, Sub-KK, Lab, author, publication status, and approval audit fields.

3. Security
- Adds the PPM role.
- Only approved authenticated profiles can use the portal.
- KK Insight and PPM can manage all news.
- Sub KK accounts can manage and approve news only inside their research group.
- Kepala Lab accounts can manage news only inside their lab; approval remains with Sub KK or KK Insight.
- Approval is performed by a server-side function that checks the caller and scope.
- News cover images use a private storage bucket with authenticated read access.
- Removes anonymous execution from the role helper and fixes its search path.

4. Important notes
- Existing records are preserved.
- New signups remain pending until an authorized account approves them.
- The browser cannot set author, approval, or publication audit fields directly.
*/

ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS approval_status text NOT NULL DEFAULT 'pending';
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS approved_at timestamptz;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS approved_by uuid REFERENCES auth.users(id) ON DELETE SET NULL;

ALTER TABLE public.profiles DROP CONSTRAINT IF EXISTS profiles_role_check;
ALTER TABLE public.profiles ADD CONSTRAINT profiles_role_check CHECK (role IN ('kk_insight', 'sub_kk', 'kepala_lab', 'ppm'));
ALTER TABLE public.profiles DROP CONSTRAINT IF EXISTS profiles_approval_status_check;
ALTER TABLE public.profiles ADD CONSTRAINT profiles_approval_status_check CHECK (approval_status IN ('pending', 'approved', 'rejected'));

CREATE TABLE IF NOT EXISTS public.news (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL CHECK (category IN ('penelitian', 'abdimas', 'inovasi', 'mitra_industri')),
  title text NOT NULL,
  excerpt text NOT NULL,
  body text NOT NULL,
  cover_image_path text,
  research_group_id uuid REFERENCES public.research_groups(id) ON DELETE SET NULL,
  lab_id uuid REFERENCES public.labs(id) ON DELETE SET NULL,
  created_by uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE RESTRICT,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'pending', 'approved', 'rejected')),
  rejection_note text,
  approved_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  approved_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_news_category ON public.news(category);
CREATE INDEX IF NOT EXISTS idx_news_status ON public.news(status);
CREATE INDEX IF NOT EXISTS idx_news_group ON public.news(research_group_id);
CREATE INDEX IF NOT EXISTS idx_news_lab ON public.news(lab_id);
CREATE INDEX IF NOT EXISTS idx_news_created_by ON public.news(created_by);

ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.fn_user_role()
RETURNS text
LANGUAGE sql
SECURITY DEFINER
STABLE
SET search_path = public
AS $$
  SELECT role FROM public.profiles
  WHERE user_id = auth.uid() AND approval_status = 'approved'
  LIMIT 1;
$$;
REVOKE EXECUTE ON FUNCTION public.fn_user_role() FROM anon;
GRANT EXECUTE ON FUNCTION public.fn_user_role() TO authenticated;

CREATE OR REPLACE FUNCTION public.fn_can_manage_news(p_group_id uuid, p_lab_id uuid)
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
STABLE
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles p
    WHERE p.user_id = auth.uid()
      AND p.approval_status = 'approved'
      AND (
        p.role IN ('kk_insight', 'ppm')
        OR (p.role = 'sub_kk' AND p.research_group_id = p_group_id)
        OR (p.role = 'kepala_lab' AND p.lab_id = p_lab_id)
      )
  );
$$;
REVOKE EXECUTE ON FUNCTION public.fn_can_manage_news(uuid, uuid) FROM anon;
GRANT EXECUTE ON FUNCTION public.fn_can_manage_news(uuid, uuid) TO authenticated;

CREATE OR REPLACE FUNCTION public.fn_approve_news(p_news_id uuid, p_approved boolean, p_rejection_note text DEFAULT NULL)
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
  WHERE user_id = auth.uid() AND approval_status = 'approved' LIMIT 1;
  IF v_profile IS NULL OR v_profile.role NOT IN ('kk_insight', 'sub_kk', 'ppm') THEN
    RAISE EXCEPTION 'Not authorized';
  END IF;

  SELECT * INTO v_news FROM public.news WHERE id = p_news_id;
  IF v_news IS NULL THEN RAISE EXCEPTION 'News not found'; END IF;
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

DROP POLICY IF EXISTS "news_select_public_or_member" ON public.news;
CREATE POLICY "news_select_public_or_member" ON public.news FOR SELECT
TO anon, authenticated
USING (status = 'approved' OR public.fn_user_role() IS NOT NULL);
DROP POLICY IF EXISTS "news_insert_scoped" ON public.news;
CREATE POLICY "news_insert_scoped" ON public.news FOR INSERT
TO authenticated
WITH CHECK (public.fn_can_manage_news(research_group_id, lab_id) AND created_by = auth.uid());
DROP POLICY IF EXISTS "news_update_scoped" ON public.news;
CREATE POLICY "news_update_scoped" ON public.news FOR UPDATE
TO authenticated
USING (public.fn_can_manage_news(research_group_id, lab_id))
WITH CHECK (public.fn_can_manage_news(research_group_id, lab_id) AND created_by = created_by);
DROP POLICY IF EXISTS "news_delete_scoped" ON public.news;
CREATE POLICY "news_delete_scoped" ON public.news FOR DELETE
TO authenticated
USING (public.fn_can_manage_news(research_group_id, lab_id));

REVOKE INSERT, UPDATE ON public.news FROM authenticated;
GRANT INSERT (category, title, excerpt, body, cover_image_path, research_group_id, lab_id) ON public.news TO authenticated;
GRANT UPDATE (category, title, excerpt, body, cover_image_path, research_group_id, lab_id) ON public.news TO authenticated;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('news-covers', 'news-covers', false, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp']::text[])
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "news_covers_read_authenticated" ON storage.objects;
CREATE POLICY "news_covers_read_authenticated" ON storage.objects FOR SELECT
TO authenticated USING (bucket_id = 'news-covers');
DROP POLICY IF EXISTS "news_covers_upload_own_folder" ON storage.objects;
CREATE POLICY "news_covers_upload_own_folder" ON storage.objects FOR INSERT
TO authenticated WITH CHECK (bucket_id = 'news-covers' AND (storage.foldername(name))[1] = auth.uid()::text);
DROP POLICY IF EXISTS "news_covers_update_own_folder" ON storage.objects;
CREATE POLICY "news_covers_update_own_folder" ON storage.objects FOR UPDATE
TO authenticated USING (bucket_id = 'news-covers' AND (storage.foldername(name))[1] = auth.uid()::text)
WITH CHECK (bucket_id = 'news-covers' AND (storage.foldername(name))[1] = auth.uid()::text);
DROP POLICY IF EXISTS "news_covers_delete_own_folder" ON storage.objects;
CREATE POLICY "news_covers_delete_own_folder" ON storage.objects FOR DELETE
TO authenticated USING (bucket_id = 'news-covers' AND (storage.foldername(name))[1] = auth.uid()::text);
