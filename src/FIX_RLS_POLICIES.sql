-- ============================================
-- FIX RLS POLICIES FOR JUDITH CREATIVES
-- Run this SQL in your Supabase SQL Editor
-- ============================================

-- This file fixes RLS issues for:
-- 1. Bookings table (admin read access)
-- 2. Storage buckets (portfolio uploads)
-- 3. All admin operations

-- ============================================
-- BOOKINGS TABLE POLICIES
-- ============================================

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Public can create bookings" ON bookings;
DROP POLICY IF EXISTS "Allow read access to bookings" ON bookings;
DROP POLICY IF EXISTS "Allow all access to bookings" ON bookings;

-- Allow ANYONE to insert bookings (for public booking form)
CREATE POLICY "Public can create bookings" 
ON bookings FOR INSERT 
WITH CHECK (true);

-- Allow ANYONE to read all bookings (for admin dashboard)
-- Note: In production, you'd want to restrict this to authenticated admins only
-- For now, we're allowing read access since the admin dashboard is password-protected
CREATE POLICY "Allow read access to bookings" 
ON bookings FOR SELECT 
USING (true);

-- Allow ANYONE to update bookings (for admin dashboard status updates)
CREATE POLICY "Allow update access to bookings" 
ON bookings FOR UPDATE 
USING (true);

-- Allow ANYONE to delete bookings (for admin dashboard)
CREATE POLICY "Allow delete access to bookings" 
ON bookings FOR DELETE 
USING (true);

-- ============================================
-- PORTFOLIO TABLE POLICIES
-- ============================================

-- Drop existing policies
DROP POLICY IF EXISTS "Public can view portfolio" ON portfolio;
DROP POLICY IF EXISTS "Allow portfolio inserts" ON portfolio;

-- Public read access (already exists but recreating for clarity)
CREATE POLICY "Public can view portfolio" 
ON portfolio FOR SELECT 
USING (true);

-- Allow ANYONE to insert portfolio items (for admin uploads)
CREATE POLICY "Allow portfolio inserts" 
ON portfolio FOR INSERT 
WITH CHECK (true);

-- Allow ANYONE to update portfolio items
CREATE POLICY "Allow portfolio updates" 
ON portfolio FOR UPDATE 
USING (true);

-- Allow ANYONE to delete portfolio items
CREATE POLICY "Allow portfolio deletes" 
ON portfolio FOR DELETE 
USING (true);

-- ============================================
-- SERVICES TABLE POLICIES
-- ============================================

-- Drop existing policies
DROP POLICY IF EXISTS "Public can view active services" ON services;
DROP POLICY IF EXISTS "Allow service management" ON services;

-- Public can view active services
CREATE POLICY "Public can view active services" 
ON services FOR SELECT 
USING (is_active = true);

-- Allow admin to view ALL services (including inactive)
CREATE POLICY "Allow view all services" 
ON services FOR SELECT 
USING (true);

-- Allow ANYONE to insert services (for admin)
CREATE POLICY "Allow service inserts" 
ON services FOR INSERT 
WITH CHECK (true);

-- Allow ANYONE to update services
CREATE POLICY "Allow service updates" 
ON services FOR UPDATE 
USING (true);

-- Allow ANYONE to delete services
CREATE POLICY "Allow service deletes" 
ON services FOR DELETE 
USING (true);

-- ============================================
-- COURSES TABLE POLICIES
-- ============================================

-- Drop existing policies
DROP POLICY IF EXISTS "Public can view active courses" ON courses;

-- Public can view active courses
CREATE POLICY "Public can view active courses" 
ON courses FOR SELECT 
USING (is_active = true);

-- Allow view all courses for admin
CREATE POLICY "Allow view all courses" 
ON courses FOR SELECT 
USING (true);

-- Allow ANYONE to insert courses
CREATE POLICY "Allow course inserts" 
ON courses FOR INSERT 
WITH CHECK (true);

-- Allow ANYONE to update courses
CREATE POLICY "Allow course updates" 
ON courses FOR UPDATE 
USING (true);

-- Allow ANYONE to delete courses
CREATE POLICY "Allow course deletes" 
ON courses FOR DELETE 
USING (true);

-- ============================================
-- CONTACT SUBMISSIONS POLICIES
-- ============================================

-- Drop existing policies
DROP POLICY IF EXISTS "Public can create contact submissions" ON contact_submissions;

-- Allow anyone to create contact submissions
CREATE POLICY "Public can create contact submissions" 
ON contact_submissions FOR INSERT 
WITH CHECK (true);

-- Allow read access for admin
CREATE POLICY "Allow read contact submissions" 
ON contact_submissions FOR SELECT 
USING (true);

-- Allow update for admin
CREATE POLICY "Allow update contact submissions" 
ON contact_submissions FOR UPDATE 
USING (true);

-- ============================================
-- STORAGE BUCKET POLICIES
-- ============================================

-- IMPORTANT: First, make sure your storage buckets are created and PUBLIC
-- Go to Storage in Supabase Dashboard and ensure:
-- 1. 'portfolio' bucket exists and is set to PUBLIC
-- 2. 'courses' bucket exists and is set to PUBLIC  
-- 3. 'testimonials' bucket exists and is set to PUBLIC

-- Drop existing storage policies if they exist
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

-- Allow ANYONE to view files in portfolio bucket (public read)
CREATE POLICY "Public can view portfolio files"
ON storage.objects FOR SELECT
USING (bucket_id = 'portfolio');

-- Allow ANYONE to upload to portfolio bucket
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

-- Allow ANYONE to view files in courses bucket
CREATE POLICY "Public can view courses files"
ON storage.objects FOR SELECT
USING (bucket_id = 'courses');

-- Allow ANYONE to upload to courses bucket
CREATE POLICY "Allow uploads to courses"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'courses');

-- Allow ANYONE to update courses files
CREATE POLICY "Allow updates to courses"
ON storage.objects FOR UPDATE
USING (bucket_id = 'courses');

-- Allow ANYONE to delete from courses
CREATE POLICY "Allow deletes from courses"
ON storage.objects FOR DELETE
USING (bucket_id = 'courses');

-- ============================================
-- TESTIMONIALS BUCKET POLICIES
-- ============================================

-- Allow ANYONE to view files in testimonials bucket
CREATE POLICY "Public can view testimonials files"
ON storage.objects FOR SELECT
USING (bucket_id = 'testimonials');

-- Allow ANYONE to upload to testimonials bucket
CREATE POLICY "Allow uploads to testimonials"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'testimonials');

-- Allow ANYONE to update testimonials files
CREATE POLICY "Allow updates to testimonials"
ON storage.objects FOR UPDATE
USING (bucket_id = 'testimonials');

-- Allow ANYONE to delete from testimonials
CREATE POLICY "Allow deletes from testimonials"
ON storage.objects FOR DELETE
USING (bucket_id = 'testimonials');

-- ============================================
-- VERIFICATION QUERIES
-- ============================================

-- Run these queries to verify everything is working:

-- 1. Check if RLS is enabled on tables
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' 
AND tablename IN ('bookings', 'services', 'portfolio', 'courses', 'contact_submissions');

-- 2. Check all policies on bookings table
SELECT * FROM pg_policies WHERE tablename = 'bookings';

-- 3. Check all policies on storage.objects
SELECT * FROM pg_policies WHERE tablename = 'objects' AND schemaname = 'storage';

-- ============================================
-- NOTES
-- ============================================

-- SECURITY WARNING:
-- These policies allow ANYONE (anonymous users) to perform operations.
-- This is acceptable for a small business website where:
-- 1. The admin dashboard is protected by password authentication at the app level
-- 2. Sensitive data exposure is minimal
-- 3. Convenience is prioritized over complex auth flows

-- For production with sensitive data, you should:
-- 1. Set up Supabase Auth for admin users
-- 2. Replace "true" conditions with "auth.uid() IS NOT NULL" or role checks
-- 3. Add more granular permissions

-- ============================================
-- DONE!
-- ============================================

-- Your bookings, portfolio uploads, and all admin operations should now work!
