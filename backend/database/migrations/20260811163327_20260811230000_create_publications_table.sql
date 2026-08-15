/*
# Create publications table for KK Insight publication tracking

1. New Tables
- `publications`
  - `id` (uuid, primary key)
  - `title` (text, not null) — judul artikel publikasi
  - `authors` (text, not null) — tim penulis internal (dipisah newline)
  - `external_authors` (text, nullable) — tim penulis eksternal
  - `journal_or_proceeding` (text, not null) — nama jurnal/prosiding
  - `publication_type` (text, not null) — jenis publikasi (Q1-Q4, S1-S6, prosiding, dll)
  - `article_url` (text, nullable) — tautan artikel
  - `loa_url` (text, nullable) — tautan LoA
  - `year` (integer, not null) — tahun publikasi untuk filter
  - `created_by` (uuid, not null, defaults to auth.uid()) — siapa yang submit
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `publications`.
- SELECT: public (anon + authenticated) can read all publications — data publikasi bersifat publik untuk ditampilkan di web.
- INSERT: only kk_insight role can submit publications.
- UPDATE: only kk_insight role can edit publications.
- DELETE: only kk_insight role can delete publications.

3. Important Notes
- Publications are publicly visible (no login required to view).
- Only KK Insight role can add/edit/delete publications (enforced via fn_user_role()).
- The `year` column enables filtering by year in the frontend.
*/

CREATE TABLE IF NOT EXISTS publications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  authors text NOT NULL,
  external_authors text,
  journal_or_proceeding text NOT NULL,
  publication_type text NOT NULL,
  article_url text,
  loa_url text,
  year integer NOT NULL DEFAULT EXTRACT(YEAR FROM now())::int,
  created_by uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE publications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "pub_select_all" ON publications;
CREATE POLICY "pub_select_all"
ON publications FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "pub_insert_kk_insight" ON publications;
CREATE POLICY "pub_insert_kk_insight"
ON publications FOR INSERT
TO authenticated
WITH CHECK (fn_user_role() = 'kk_insight');

DROP POLICY IF EXISTS "pub_update_kk_insight" ON publications;
CREATE POLICY "pub_update_kk_insight"
ON publications FOR UPDATE
TO authenticated
USING (fn_user_role() = 'kk_insight')
WITH CHECK (fn_user_role() = 'kk_insight');

DROP POLICY IF EXISTS "pub_delete_kk_insight" ON publications;
CREATE POLICY "pub_delete_kk_insight"
ON publications FOR DELETE
TO authenticated
USING (fn_user_role() = 'kk_insight');

CREATE INDEX IF NOT EXISTS idx_publications_year ON publications(year);
CREATE INDEX IF NOT EXISTS idx_publications_type ON publications(publication_type);
