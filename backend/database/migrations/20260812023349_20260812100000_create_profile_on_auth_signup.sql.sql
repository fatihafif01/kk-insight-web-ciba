/*
# Create a secure profile automatically for every new account

1. Purpose
- Ensure every registered Supabase account receives a matching public profile row.
- Remove the dependency on a browser-side profile insert, which can fail when a new session is not immediately available.

2. Existing table used
- `public.profiles.user_id`: links the profile to `auth.users` and remains unique.
- `public.profiles.full_name`: stores the name supplied during registration, falling back to the account email when no name is supplied.
- `public.profiles.role`: stores the selected portal role from the supported role list.
- `public.profiles.approval_status`: always starts as `pending`.
- `public.profiles.approved_at` and `public.profiles.approved_by`: remain empty until an authorized KK Insight administrator approves the account.

3. Security changes
- Adds a SECURITY DEFINER trigger function owned by the database to create profiles after account creation.
- The function uses the newly created auth account as the profile owner and never accepts an arbitrary user ID.
- Role and approval fields remain protected from direct authenticated-client writes.
- Keeps the existing approval function as the only path for approving or rejecting accounts.
- Restricts profile reads to the profile owner or an approved KK Insight administrator.

4. Important notes
- Existing profiles and user data are preserved.
- New accounts are not granted portal access automatically; they remain pending until approved.
- Invalid or missing role metadata is stored as `ppm` and still remains pending for administrator review.
*/

CREATE OR REPLACE FUNCTION public.handle_new_auth_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  requested_role text := COALESCE(NEW.raw_user_meta_data ->> 'role', 'ppm');
  requested_name text := NULLIF(trim(COALESCE(NEW.raw_user_meta_data ->> 'full_name', '')), '');
BEGIN
  IF requested_role NOT IN ('kk_insight', 'sub_kk', 'kepala_lab', 'ppm') THEN
    requested_role := 'ppm';
  END IF;

  INSERT INTO public.profiles (user_id, full_name, role, approval_status)
  VALUES (
    NEW.id,
    COALESCE(requested_name, NEW.email, 'Pengguna baru'),
    requested_role,
    'pending'
  )
  ON CONFLICT (user_id) DO NOTHING;

  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.handle_new_auth_user() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.handle_new_auth_user() FROM anon;
REVOKE EXECUTE ON FUNCTION public.handle_new_auth_user() FROM authenticated;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_auth_user();

REVOKE INSERT ON public.profiles FROM authenticated;

DROP POLICY IF EXISTS "profiles_select" ON public.profiles;
CREATE POLICY "profiles_select" ON public.profiles FOR SELECT
TO authenticated
USING (
  auth.uid() = user_id
  OR public.fn_user_role() = 'kk_insight'
);
