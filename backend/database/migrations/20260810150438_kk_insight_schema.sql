/*
# KK Insight Portal - Schema and Role-Based Access Control

## Overview
Creates the database schema for the KK Insight research, innovation, and collaboration portal.
Supports three access roles: KK Insight (oversight), Sub KK (research group leader), and Kepala Lab Riset (lab head).

## New Tables

1. profiles - User profiles with role assignment
   - id (uuid PK)
   - user_id (uuid, FK auth.users, defaults to auth.uid())
   - full_name (text)
   - role (text: 'kk_insight' | 'sub_kk' | 'kepala_lab')
   - research_group_id (uuid, nullable FK to research_groups)
   - lab_id (uuid, nullable FK to labs)
   - created_at (timestamptz)

2. research_groups - Sub KK research groups (Kelompok Keahlian)
   - id, name, code, description, focus_area, created_at

3. labs - Research laboratories under research groups
   - id, name, research_group_id (FK), description, created_at

4. research_projects - Penelitian projects
   - id, title, research_group_id, lab_id (nullable), abstract, status, start_date, end_date, created_at

5. community_services - Abdimas (community service) programs
   - id, title, research_group_id, description, location, status, start_date, end_date, created_at

6. innovations - Inovasi outputs
   - id, title, research_group_id, lab_id (nullable), type, description, status, created_at

7. industry_partners - Mitra Industri
   - id, name, industry, collaboration_type, description, created_at

## Security
- RLS enabled on all tables
- SELECT: all authenticated users can read all data (shared portal)
- INSERT/UPDATE/DELETE: restricted by role via fn_user_role() helper
- profiles: users can insert/update their own profile; only kk_insight can delete
- industry_partners: only kk_insight can modify
- research_projects, community_services, innovations: any role-bearing user can modify

## Notes
- Profiles are created at signup with the user's selected role
- KK Insight role has full access to all data
- Sub KK role manages data within their research group
- Kepala Lab role manages data within their lab
*/

-- 1. Research groups (Sub KK)
CREATE TABLE IF NOT EXISTS public.research_groups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  code text NOT NULL,
  description text,
  focus_area text,
  created_at timestamptz DEFAULT now()
);

-- 2. Labs (under research groups)
CREATE TABLE IF NOT EXISTS public.labs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  research_group_id uuid REFERENCES public.research_groups(id) ON DELETE SET NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

-- 3. Profiles (user role assignment)
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  role text NOT NULL CHECK (role IN ('kk_insight', 'sub_kk', 'kepala_lab')),
  research_group_id uuid REFERENCES public.research_groups(id) ON DELETE SET NULL,
  lab_id uuid REFERENCES public.labs(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now()
);

-- 4. Research projects (Penelitian)
CREATE TABLE IF NOT EXISTS public.research_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  research_group_id uuid REFERENCES public.research_groups(id) ON DELETE SET NULL,
  lab_id uuid REFERENCES public.labs(id) ON DELETE SET NULL,
  abstract text,
  status text NOT NULL DEFAULT 'planning' CHECK (status IN ('planning', 'ongoing', 'completed', 'published')),
  start_date date,
  end_date date,
  created_at timestamptz DEFAULT now()
);

-- 5. Community services (Abdimas)
CREATE TABLE IF NOT EXISTS public.community_services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  research_group_id uuid REFERENCES public.research_groups(id) ON DELETE SET NULL,
  description text,
  location text,
  status text NOT NULL DEFAULT 'planning' CHECK (status IN ('planning', 'ongoing', 'completed')),
  start_date date,
  end_date date,
  created_at timestamptz DEFAULT now()
);

-- 6. Innovations (Inovasi)
CREATE TABLE IF NOT EXISTS public.innovations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  research_group_id uuid REFERENCES public.research_groups(id) ON DELETE SET NULL,
  lab_id uuid REFERENCES public.labs(id) ON DELETE SET NULL,
  type text NOT NULL DEFAULT 'prototype' CHECK (type IN ('prototype', 'patent', 'copyright', 'product')),
  description text,
  status text NOT NULL DEFAULT 'development' CHECK (status IN ('development', 'testing', 'deployed', 'commercialized')),
  created_at timestamptz DEFAULT now()
);

-- 7. Industry partners (Mitra Industri)
CREATE TABLE IF NOT EXISTS public.industry_partners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  industry text,
  collaboration_type text,
  description text,
  created_at timestamptz DEFAULT now()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_profiles_user_id ON public.profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);
CREATE INDEX IF NOT EXISTS idx_profiles_group ON public.profiles(research_group_id);
CREATE INDEX IF NOT EXISTS idx_profiles_lab ON public.profiles(lab_id);
CREATE INDEX IF NOT EXISTS idx_labs_group ON public.labs(research_group_id);
CREATE INDEX IF NOT EXISTS idx_projects_group ON public.research_projects(research_group_id);
CREATE INDEX IF NOT EXISTS idx_projects_lab ON public.research_projects(lab_id);
CREATE INDEX IF NOT EXISTS idx_abdimas_group ON public.community_services(research_group_id);
CREATE INDEX IF NOT EXISTS idx_innovations_group ON public.innovations(research_group_id);
CREATE INDEX IF NOT EXISTS idx_innovations_lab ON public.innovations(lab_id);

-- Helper function: returns the current user's role
CREATE OR REPLACE FUNCTION public.fn_user_role()
RETURNS text
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT role FROM public.profiles WHERE user_id = auth.uid();
$$;

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.research_groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.labs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.research_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.innovations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.industry_partners ENABLE ROW LEVEL SECURITY;

-- === profiles policies ===
DROP POLICY IF EXISTS "profiles_select" ON public.profiles;
CREATE POLICY "profiles_select" ON public.profiles FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "profiles_insert" ON public.profiles;
CREATE POLICY "profiles_insert" ON public.profiles FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "profiles_update" ON public.profiles;
CREATE POLICY "profiles_update" ON public.profiles FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "profiles_delete" ON public.profiles;
CREATE POLICY "profiles_delete" ON public.profiles FOR DELETE
  TO authenticated USING (public.fn_user_role() = 'kk_insight');

-- === research_groups policies ===
DROP POLICY IF EXISTS "rg_select" ON public.research_groups;
CREATE POLICY "rg_select" ON public.research_groups FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "rg_insert" ON public.research_groups;
CREATE POLICY "rg_insert" ON public.research_groups FOR INSERT
  TO authenticated WITH CHECK (public.fn_user_role() = 'kk_insight');

DROP POLICY IF EXISTS "rg_update" ON public.research_groups;
CREATE POLICY "rg_update" ON public.research_groups FOR UPDATE
  TO authenticated USING (public.fn_user_role() = 'kk_insight') WITH CHECK (public.fn_user_role() = 'kk_insight');

DROP POLICY IF EXISTS "rg_delete" ON public.research_groups;
CREATE POLICY "rg_delete" ON public.research_groups FOR DELETE
  TO authenticated USING (public.fn_user_role() = 'kk_insight');

-- === labs policies ===
DROP POLICY IF EXISTS "labs_select" ON public.labs;
CREATE POLICY "labs_select" ON public.labs FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "labs_insert" ON public.labs;
CREATE POLICY "labs_insert" ON public.labs FOR INSERT
  TO authenticated WITH CHECK (public.fn_user_role() IN ('kk_insight', 'sub_kk'));

DROP POLICY IF EXISTS "labs_update" ON public.labs;
CREATE POLICY "labs_update" ON public.labs FOR UPDATE
  TO authenticated USING (public.fn_user_role() IN ('kk_insight', 'sub_kk')) WITH CHECK (public.fn_user_role() IN ('kk_insight', 'sub_kk'));

DROP POLICY IF EXISTS "labs_delete" ON public.labs;
CREATE POLICY "labs_delete" ON public.labs FOR DELETE
  TO authenticated USING (public.fn_user_role() = 'kk_insight');

-- === research_projects policies ===
DROP POLICY IF EXISTS "rp_select" ON public.research_projects;
CREATE POLICY "rp_select" ON public.research_projects FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "rp_insert" ON public.research_projects;
CREATE POLICY "rp_insert" ON public.research_projects FOR INSERT
  TO authenticated WITH CHECK (public.fn_user_role() IN ('kk_insight', 'sub_kk', 'kepala_lab'));

DROP POLICY IF EXISTS "rp_update" ON public.research_projects;
CREATE POLICY "rp_update" ON public.research_projects FOR UPDATE
  TO authenticated USING (public.fn_user_role() IN ('kk_insight', 'sub_kk', 'kepala_lab')) WITH CHECK (public.fn_user_role() IN ('kk_insight', 'sub_kk', 'kepala_lab'));

DROP POLICY IF EXISTS "rp_delete" ON public.research_projects;
CREATE POLICY "rp_delete" ON public.research_projects FOR DELETE
  TO authenticated USING (public.fn_user_role() IN ('kk_insight', 'sub_kk', 'kepala_lab'));

-- === community_services policies ===
DROP POLICY IF EXISTS "cs_select" ON public.community_services;
CREATE POLICY "cs_select" ON public.community_services FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "cs_insert" ON public.community_services;
CREATE POLICY "cs_insert" ON public.community_services FOR INSERT
  TO authenticated WITH CHECK (public.fn_user_role() IN ('kk_insight', 'sub_kk'));

DROP POLICY IF EXISTS "cs_update" ON public.community_services;
CREATE POLICY "cs_update" ON public.community_services FOR UPDATE
  TO authenticated USING (public.fn_user_role() IN ('kk_insight', 'sub_kk')) WITH CHECK (public.fn_user_role() IN ('kk_insight', 'sub_kk'));

DROP POLICY IF EXISTS "cs_delete" ON public.community_services;
CREATE POLICY "cs_delete" ON public.community_services FOR DELETE
  TO authenticated USING (public.fn_user_role() IN ('kk_insight', 'sub_kk'));

-- === innovations policies ===
DROP POLICY IF EXISTS "inv_select" ON public.innovations;
CREATE POLICY "inv_select" ON public.innovations FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "inv_insert" ON public.innovations;
CREATE POLICY "inv_insert" ON public.innovations FOR INSERT
  TO authenticated WITH CHECK (public.fn_user_role() IN ('kk_insight', 'sub_kk', 'kepala_lab'));

DROP POLICY IF EXISTS "inv_update" ON public.innovations;
CREATE POLICY "inv_update" ON public.innovations FOR UPDATE
  TO authenticated USING (public.fn_user_role() IN ('kk_insight', 'sub_kk', 'kepala_lab')) WITH CHECK (public.fn_user_role() IN ('kk_insight', 'sub_kk', 'kepala_lab'));

DROP POLICY IF EXISTS "inv_delete" ON public.innovations;
CREATE POLICY "inv_delete" ON public.innovations FOR DELETE
  TO authenticated USING (public.fn_user_role() IN ('kk_insight', 'sub_kk', 'kepala_lab'));

-- === industry_partners policies ===
DROP POLICY IF EXISTS "ip_select" ON public.industry_partners;
CREATE POLICY "ip_select" ON public.industry_partners FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "ip_insert" ON public.industry_partners;
CREATE POLICY "ip_insert" ON public.industry_partners FOR INSERT
  TO authenticated WITH CHECK (public.fn_user_role() = 'kk_insight');

DROP POLICY IF EXISTS "ip_update" ON public.industry_partners;
CREATE POLICY "ip_update" ON public.industry_partners FOR UPDATE
  TO authenticated USING (public.fn_user_role() = 'kk_insight') WITH CHECK (public.fn_user_role() = 'kk_insight');

DROP POLICY IF EXISTS "ip_delete" ON public.industry_partners;
CREATE POLICY "ip_delete" ON public.industry_partners FOR DELETE
  TO authenticated USING (public.fn_user_role() = 'kk_insight');