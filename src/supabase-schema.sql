-- Judith Creatives Database Schema
-- Run this SQL in your Supabase SQL Editor to create all necessary tables

-- ============================================
-- BOOKINGS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Client Information
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  
  -- Booking Details
  service TEXT NOT NULL,
  event_date DATE NOT NULL,
  location TEXT,
  duration TEXT,
  message TEXT,
  
  -- Pricing
  budget TEXT,
  
  -- Status Management
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'completed', 'cancelled')),
  
  -- Admin Notes
  admin_notes TEXT,
  
  -- Metadata
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for faster queries
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_event_date ON bookings(event_date);
CREATE INDEX IF NOT EXISTS idx_bookings_created_at ON bookings(created_at);

-- ============================================
-- SERVICES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Service Information
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('weddings', 'store-launches', 'brand-videos', 'modelling', 'birthdays', 'other')),
  description TEXT NOT NULL,
  
  -- Pricing
  price DECIMAL(10, 2) NOT NULL,
  duration TEXT,
  
  -- Features
  features JSONB DEFAULT '[]'::jsonb,
  
  -- Display
  image_url TEXT,
  is_featured BOOLEAN DEFAULT false,
  display_order INTEGER DEFAULT 0,
  
  -- Status
  is_active BOOLEAN DEFAULT true,
  
  -- Metadata
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for faster queries
CREATE INDEX IF NOT EXISTS idx_services_category ON services(category);
CREATE INDEX IF NOT EXISTS idx_services_is_active ON services(is_active);

-- ============================================
-- PORTFOLIO TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS portfolio (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Portfolio Information
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('weddings', 'store-launches', 'brand-videos', 'modelling', 'birthdays', 'all')),
  description TEXT,
  
  -- Media
  image_url TEXT,
  video_url TEXT,
  media_type TEXT DEFAULT 'image' CHECK (media_type IN ('image', 'video')),
  
  -- Client Info (optional)
  client_name TEXT,
  event_date DATE,
  
  -- Display
  is_featured BOOLEAN DEFAULT false,
  display_order INTEGER DEFAULT 0,
  
  -- Tags for filtering
  tags JSONB DEFAULT '[]'::jsonb,
  
  -- Metadata
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Constraint: either image_url or video_url must be present
  CONSTRAINT portfolio_media_check CHECK (
    (media_type = 'image' AND image_url IS NOT NULL) OR
    (media_type = 'video' AND video_url IS NOT NULL)
  )
);

-- Index for faster queries
CREATE INDEX IF NOT EXISTS idx_portfolio_category ON portfolio(category);
CREATE INDEX IF NOT EXISTS idx_portfolio_is_featured ON portfolio(is_featured);
CREATE INDEX IF NOT EXISTS idx_portfolio_media_type ON portfolio(media_type);

-- ============================================
-- COURSES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS courses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Course Information
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  instructor TEXT DEFAULT 'Judith',
  
  -- Pricing
  price DECIMAL(10, 2) NOT NULL,
  
  -- Course Details
  duration TEXT,
  level TEXT CHECK (level IN ('beginner', 'intermediate', 'advanced', 'all')),
  modules JSONB DEFAULT '[]'::jsonb,
  
  -- Media
  thumbnail_url TEXT,
  preview_video_url TEXT,
  
  -- Course Content
  curriculum JSONB DEFAULT '[]'::jsonb,
  
  -- Stats
  enrolled_count INTEGER DEFAULT 0,
  rating DECIMAL(2, 1) DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  
  -- Display
  is_featured BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  
  -- Metadata
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for faster queries
CREATE INDEX IF NOT EXISTS idx_courses_is_active ON courses(is_active);
CREATE INDEX IF NOT EXISTS idx_courses_level ON courses(level);

-- ============================================
-- COURSE ENROLLMENTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS course_enrollments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Enrollment Details
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  
  -- Student Information
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  
  -- Payment
  payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'completed', 'failed', 'refunded')),
  amount_paid DECIMAL(10, 2),
  
  -- Progress
  progress INTEGER DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  completed BOOLEAN DEFAULT false,
  
  -- Metadata
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for faster queries
CREATE INDEX IF NOT EXISTS idx_enrollments_course_id ON course_enrollments(course_id);
CREATE INDEX IF NOT EXISTS idx_enrollments_email ON course_enrollments(email);

-- ============================================
-- TESTIMONIALS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS testimonials (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Client Information
  name TEXT NOT NULL,
  role TEXT,
  company TEXT,
  
  -- Testimonial Content
  content TEXT NOT NULL,
  rating INTEGER DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  
  -- Media
  image_url TEXT,
  video_url TEXT,
  is_video BOOLEAN DEFAULT false,
  
  -- Display
  is_featured BOOLEAN DEFAULT false,
  is_approved BOOLEAN DEFAULT false,
  display_order INTEGER DEFAULT 0,
  
  -- Metadata
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for faster queries
CREATE INDEX IF NOT EXISTS idx_testimonials_is_approved ON testimonials(is_approved);

-- ============================================
-- CONTACT SUBMISSIONS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS contact_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Contact Information
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT,
  message TEXT NOT NULL,
  
  -- Status
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'read', 'responded', 'archived')),
  
  -- Admin Response
  admin_notes TEXT,
  responded_at TIMESTAMP WITH TIME ZONE,
  
  -- Metadata
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for faster queries
CREATE INDEX IF NOT EXISTS idx_contact_status ON contact_submissions(status);
CREATE INDEX IF NOT EXISTS idx_contact_created_at ON contact_submissions(created_at);

-- ============================================
-- ADMIN SETTINGS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS admin_settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Settings Key-Value
  setting_key TEXT UNIQUE NOT NULL,
  setting_value JSONB NOT NULL,
  
  -- Metadata
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for faster queries
CREATE INDEX IF NOT EXISTS idx_settings_key ON admin_settings(setting_key);

-- ============================================
-- PRICING TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS pricing (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Service Type
  service_type TEXT NOT NULL,
  service_name TEXT NOT NULL,
  
  -- Pricing Details
  base_price DECIMAL(10, 2) NOT NULL,
  currency TEXT DEFAULT 'KES',
  
  -- Additional Info
  description TEXT,
  inclusions JSONB DEFAULT '[]'::jsonb,
  
  -- Status
  is_active BOOLEAN DEFAULT true,
  
  -- Metadata
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- FUNCTIONS AND TRIGGERS
-- ============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Add triggers to all tables
CREATE TRIGGER update_bookings_updated_at BEFORE UPDATE ON bookings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_services_updated_at BEFORE UPDATE ON services FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_portfolio_updated_at BEFORE UPDATE ON portfolio FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_courses_updated_at BEFORE UPDATE ON courses FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_enrollments_updated_at BEFORE UPDATE ON course_enrollments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_testimonials_updated_at BEFORE UPDATE ON testimonials FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_contact_updated_at BEFORE UPDATE ON contact_submissions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_settings_updated_at BEFORE UPDATE ON admin_settings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_pricing_updated_at BEFORE UPDATE ON pricing FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

-- Enable RLS on all tables
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE pricing ENABLE ROW LEVEL SECURITY;

-- Public read access for services (active only)
CREATE POLICY "Public can view active services" ON services FOR SELECT USING (is_active = true);

-- Public read access for portfolio
CREATE POLICY "Public can view portfolio" ON portfolio FOR SELECT USING (true);

-- Public read access for courses (active only)
CREATE POLICY "Public can view active courses" ON courses FOR SELECT USING (is_active = true);

-- Public read access for approved testimonials
CREATE POLICY "Public can view approved testimonials" ON testimonials FOR SELECT USING (is_approved = true);

-- Public read access for active pricing
CREATE POLICY "Public can view active pricing" ON pricing FOR SELECT USING (is_active = true);

-- Public insert access for bookings (anyone can create)
CREATE POLICY "Public can create bookings" ON bookings FOR INSERT WITH CHECK (true);

-- Public insert access for contact submissions (anyone can create)
CREATE POLICY "Public can create contact submissions" ON contact_submissions FOR INSERT WITH CHECK (true);

-- Public insert access for course enrollments (anyone can enroll)
CREATE POLICY "Public can enroll in courses" ON course_enrollments FOR INSERT WITH CHECK (true);

-- ============================================
-- SAMPLE DATA (Optional - for testing)
-- ============================================

-- Insert sample services
INSERT INTO services (name, category, description, price, duration, features, is_featured) VALUES
('Wedding Photography & Videography', 'weddings', 'Complete coverage of your special day with cinematic videos and stunning photos', 150000.00, '8-10 hours', '["Professional photographer and videographer", "Cinematic video editing", "300+ edited photos", "Highlight reel", "Full ceremony coverage"]', true),
('Store Launch Coverage', 'store-launches', 'Document your grand opening with professional photos and promotional videos', 45000.00, '4-6 hours', '["Event coverage", "Promotional video", "100+ edited photos", "Social media content", "Behind-the-scenes footage"]', true),
('Brand Video Production', 'brand-videos', 'Elevate your brand with professional commercial videos', 75000.00, 'Custom', '["Concept development", "Professional filming", "Motion graphics", "Color grading", "Multiple revisions"]', true),
('Modelling Portfolio Shoot', 'modelling', 'Build your portfolio with stunning professional photos', 25000.00, '2-3 hours', '["50+ edited photos", "Multiple outfit changes", "Professional lighting", "Retouching included", "Digital delivery"]', false),
('Birthday Party Coverage', 'birthdays', 'Capture the joy and memories of your celebration', 30000.00, '3-4 hours', '["Full party coverage", "Candid moments", "Group photos", "100+ edited photos", "Same-day highlights"]', false);

-- Insert sample portfolio items
INSERT INTO portfolio (title, category, description, image_url, is_featured) VALUES
('Sarah & James Wedding', 'weddings', 'A beautiful garden wedding captured in golden hour', 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800', true),
('Urban Boutique Launch', 'store-launches', 'Grand opening of a modern fashion boutique in Nairobi', 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800', true),
('Tech Startup Brand Video', 'brand-videos', 'Dynamic brand video for an innovative tech company', 'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=800', true),
('Fashion Model Portfolio', 'modelling', 'Editorial fashion shoot for emerging model', 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800', false);

-- Insert sample courses
INSERT INTO courses (title, description, price, duration, level, thumbnail_url, is_featured, is_active) VALUES
('Cinematic Videography Masterclass', 'Learn to create stunning cinematic videos from concept to final edit', 15000.00, '6 weeks', 'intermediate', 'https://images.unsplash.com/photo-1492619424560-35b962c9a5d4?w=800', true, true),
('Professional Photography Basics', 'Master the fundamentals of professional photography and lighting', 12000.00, '4 weeks', 'beginner', 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800', true, true);

-- Insert sample testimonials
INSERT INTO testimonials (name, role, company, content, rating, is_featured, is_approved) VALUES
('Sarah Mitchell', 'Bride', null, 'Judith captured our wedding day perfectly! The photos and videos are absolutely stunning. She has an incredible eye for detail and made us feel so comfortable throughout the day.', 5, true, true),
('David Kimani', 'CEO', 'TechHub Africa', 'Working with Judith on our brand video was an amazing experience. She understood our vision and delivered beyond our expectations. Highly professional!', 5, true, true),
('Grace Wanjiru', 'Store Owner', 'Grace Boutique', 'The coverage of our store launch was phenomenal. Judith created beautiful content that we still use for marketing. Worth every penny!', 5, true, true);

-- Insert default admin settings
INSERT INTO admin_settings (setting_key, setting_value) VALUES
('email_notifications', '{"booking_notifications": true, "contact_notifications": true, "admin_email": "judith@judithcreatives.com"}'::jsonb),
('site_settings', '{"maintenance_mode": false, "allow_bookings": true, "show_pricing": true}'::jsonb),
('social_media', '{"instagram": "@judithcreatives", "facebook": "judithcreatives", "twitter": "@judithcreatives"}'::jsonb);

-- ============================================
-- STORAGE BUCKETS (Run in Supabase Dashboard)
-- ============================================
-- You'll need to create these storage buckets manually in Supabase Dashboard:
-- 1. 'portfolio' - for portfolio images and videos
-- 2. 'courses' - for course thumbnails and content
-- 3. 'testimonials' - for client photos

-- Storage policies (apply after creating buckets):
-- Allow public read access:
-- CREATE POLICY "Public Access" ON storage.objects FOR SELECT USING (bucket_id = 'portfolio');
-- CREATE POLICY "Public Access" ON storage.objects FOR SELECT USING (bucket_id = 'courses');
-- CREATE POLICY "Public Access" ON storage.objects FOR SELECT USING (bucket_id = 'testimonials');