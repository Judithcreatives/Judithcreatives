-- Storage Bucket Policies for Judith Creatives
-- Run this SQL in your Supabase SQL Editor after creating the buckets

-- IMPORTANT FIRST STEPS:
-- 1. Go to Storage in Supabase Dashboard
-- 2. Create these buckets if they don't exist: 'portfolio', 'courses', 'testimonials'
-- 3. For EACH bucket, click Settings and turn ON "Public bucket"
-- 4. Then run this SQL to set up the policies

-- ============================================
-- DROP EXISTING POLICIES (to avoid conflicts)
-- ============================================

DROP POLICY IF EXISTS "Public can view portfolio files" ON storage.objects;
DROP POLICY IF EXISTS "Allow uploads to portfolio" ON storage.objects;
DROP POLICY IF EXISTS "Allow updates to portfolio" ON storage.objects;
DROP POLICY IF EXISTS "Allow deletes from portfolio" ON storage.objects;

DROP POLICY IF EXISTS "Public can view courses files" ON storage.objects;
DROP POLICY IF EXISTS "Allow uploads to courses" ON storage.objects;
DROP POLICY IF EXISTS "Allow updates to courses" ON storage.objects;
DROP POLICY IF EXISTS "Allow deletes from courses" ON storage.objects;

DROP POLICY IF EXISTS "Public can view testimonials files" ON storage.objects;
DROP POLICY IF EXISTS "Allow uploads to testimonials" ON storage.objects;
DROP POLICY IF EXISTS "Allow updates to testimonials" ON storage.objects;
DROP POLICY IF EXISTS "Allow deletes from testimonials" ON storage.objects;

-- ============================================
-- PORTFOLIO BUCKET POLICIES
-- ============================================

-- Allow public to read files from portfolio bucket
CREATE POLICY "Public can view portfolio files"
ON storage.objects FOR SELECT
USING (bucket_id = 'portfolio');

-- Allow ANYONE to upload to portfolio (for admin uploads without auth)
CREATE POLICY "Allow uploads to portfolio"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'portfolio');

-- Allow ANYONE to update portfolio files
CREATE POLICY "Allow updates to portfolio"
ON storage.objects FOR UPDATE
USING (bucket_id = 'portfolio');

-- Allow ANYONE to delete from portfolio
CREATE POLICY "Allow deletes from portfolio"
ON storage.objects FOR DELETE
USING (bucket_id = 'portfolio');

-- ============================================
-- COURSES BUCKET POLICIES
-- ============================================

-- Allow public to read files from courses bucket
CREATE POLICY "Public can view courses files"
ON storage.objects FOR SELECT
USING (bucket_id = 'courses');

-- Allow uploads to courses bucket
CREATE POLICY "Allow uploads to courses"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'courses');

-- Allow updates to courses files
CREATE POLICY "Allow updates to courses"
ON storage.objects FOR UPDATE
USING (bucket_id = 'courses');

-- Allow deletes from courses
CREATE POLICY "Allow deletes from courses"
ON storage.objects FOR DELETE
USING (bucket_id = 'courses');

-- ============================================
-- TESTIMONIALS BUCKET POLICIES
-- ============================================

-- Allow public to read files from testimonials bucket
CREATE POLICY "Public can view testimonials files"
ON storage.objects FOR SELECT
USING (bucket_id = 'testimonials');

-- Allow uploads to testimonials bucket
CREATE POLICY "Allow uploads to testimonials"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'testimonials');

-- Allow updates to testimonials files
CREATE POLICY "Allow updates to testimonials"
ON storage.objects FOR UPDATE
USING (bucket_id = 'testimonials');

-- Allow deletes from testimonials
CREATE POLICY "Allow deletes from testimonials"
ON storage.objects FOR DELETE
USING (bucket_id = 'testimonials');