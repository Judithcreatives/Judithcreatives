import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from '../utils/supabase/info';

// Initialize Supabase client
const supabaseUrl = `https://${projectId}.supabase.co`;
const supabaseAnonKey = publicAnonKey;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ============================================
// BOOKINGS
// ============================================

export interface Booking {
  id?: string;
  created_at?: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  event_date: string;
  location?: string;
  duration?: string;
  message?: string;
  budget?: string;
  status?: 'pending' | 'approved' | 'rejected' | 'completed' | 'cancelled';
  admin_notes?: string;
}

export const bookingService = {
  // Create a new booking
  async create(booking: Booking) {
    const { data, error } = await supabase
      .from('bookings')
      .insert([booking])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Get all bookings (admin only)
  async getAll() {
    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  // Get bookings by status
  async getByStatus(status: string) {
    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .eq('status', status)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  // Update booking status
  async updateStatus(id: string, status: string, admin_notes?: string) {
    const updates: any = { status };
    if (admin_notes) updates.admin_notes = admin_notes;

    const { data, error } = await supabase
      .from('bookings')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Delete booking
  async delete(id: string) {
    const { error } = await supabase
      .from('bookings')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  },
};

// ============================================
// SERVICES
// ============================================

export interface Service {
  id?: string;
  name: string;
  category: string;
  description: string;
  price: number;
  duration?: string;
  features?: string[];
  image_url?: string;
  is_featured?: boolean;
  display_order?: number;
  is_active?: boolean;
}

export const serviceService = {
  // Get all active services
  async getAll() {
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  // Get services by category
  async getByCategory(category: string) {
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .eq('category', category)
      .eq('is_active', true)
      .order('display_order', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  // Get featured services
  async getFeatured() {
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .eq('is_featured', true)
      .eq('is_active', true)
      .order('display_order', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  // Create service
  async create(service: Service) {
    const { data, error } = await supabase
      .from('services')
      .insert([service])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Update service
  async update(id: string, service: Partial<Service>) {
    const { data, error } = await supabase
      .from('services')
      .update(service)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Delete service
  async delete(id: string) {
    const { error } = await supabase
      .from('services')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  },
};

// ============================================
// PORTFOLIO
// ============================================

export interface PortfolioItem {
  id?: string;
  title: string;
  category: string;
  description?: string;
  image_url?: string;
  video_url?: string;
  media_type?: 'image' | 'video';
  client_name?: string;
  event_date?: string;
  is_featured?: boolean;
  display_order?: number;
  tags?: string[];
}

export const portfolioService = {
  // Get all portfolio items
  async getAll() {
    const { data, error } = await supabase
      .from('portfolio')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  // Get portfolio by category
  async getByCategory(category: string) {
    if (category === 'all') {
      return this.getAll();
    }

    const { data, error } = await supabase
      .from('portfolio')
      .select('*')
      .eq('category', category)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  // Get featured portfolio items
  async getFeatured() {
    const { data, error } = await supabase
      .from('portfolio')
      .select('*')
      .eq('is_featured', true)
      .order('display_order', { ascending: true })
      .limit(6);
    
    if (error) throw error;
    return data;
  },

  // Create portfolio item
  async create(item: PortfolioItem) {
    const { data, error } = await supabase
      .from('portfolio')
      .insert([item])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Update portfolio item
  async update(id: string, item: Partial<PortfolioItem>) {
    const { data, error } = await supabase
      .from('portfolio')
      .update(item)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Delete portfolio item
  async delete(id: string) {
    const { error } = await supabase
      .from('portfolio')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  },
};

// ============================================
// COURSES
// ============================================

export interface Course {
  id?: string;
  title: string;
  description: string;
  instructor?: string;
  price: number;
  duration?: string;
  level?: string;
  modules?: any[];
  thumbnail_url?: string;
  preview_video_url?: string;
  curriculum?: any[];
  enrolled_count?: number;
  rating?: number;
  review_count?: number;
  is_featured?: boolean;
  is_active?: boolean;
  display_order?: number;
}

export const courseService = {
  // Get all active courses
  async getAll() {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  // Get course by ID
  async getById(id: string) {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Get featured courses
  async getFeatured() {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .eq('is_featured', true)
      .eq('is_active', true)
      .order('display_order', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  // Create course
  async create(course: Course) {
    const { data, error } = await supabase
      .from('courses')
      .insert([course])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Update course
  async update(id: string, course: Partial<Course>) {
    const { data, error } = await supabase
      .from('courses')
      .update(course)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Delete course
  async delete(id: string) {
    const { error } = await supabase
      .from('courses')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  },
};

// ============================================
// COURSE ENROLLMENTS
// ============================================

export interface CourseEnrollment {
  id?: string;
  course_id: string;
  name: string;
  email: string;
  phone?: string;
  payment_status?: string;
  amount_paid?: number;
  progress?: number;
  completed?: boolean;
}

export const enrollmentService = {
  // Create enrollment
  async create(enrollment: CourseEnrollment) {
    const { data, error } = await supabase
      .from('course_enrollments')
      .insert([enrollment])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Get all enrollments
  async getAll() {
    const { data, error } = await supabase
      .from('course_enrollments')
      .select('*, courses(*)')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  // Get enrollments by course
  async getByCourse(courseId: string) {
    const { data, error } = await supabase
      .from('course_enrollments')
      .select('*')
      .eq('course_id', courseId)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },
};

// ============================================
// TESTIMONIALS
// ============================================

export interface Testimonial {
  id?: string;
  name: string;
  role?: string;
  company?: string;
  content: string;
  rating?: number;
  image_url?: string;
  is_featured?: boolean;
  is_approved?: boolean;
  display_order?: number;
}

export const testimonialService = {
  // Get approved testimonials
  async getApproved() {
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .eq('is_approved', true)
      .order('display_order', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  // Get featured testimonials
  async getFeatured() {
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .eq('is_featured', true)
      .eq('is_approved', true)
      .order('display_order', { ascending: true })
      .limit(3);
    
    if (error) throw error;
    return data;
  },

  // Get all testimonials (admin)
  async getAll() {
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  // Update testimonial
  async update(id: string, testimonial: Partial<Testimonial>) {
    const { data, error } = await supabase
      .from('testimonials')
      .update(testimonial)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },
};

// ============================================
// CONTACT SUBMISSIONS
// ============================================

export interface ContactSubmission {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  status?: string;
  admin_notes?: string;
}

export const contactService = {
  // Create contact submission
  async create(submission: ContactSubmission) {
    const { data, error } = await supabase
      .from('contact_submissions')
      .insert([submission])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Get all submissions (admin)
  async getAll() {
    const { data, error } = await supabase
      .from('contact_submissions')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  // Update submission status
  async updateStatus(id: string, status: string, admin_notes?: string) {
    const updates: any = { status };
    if (admin_notes) updates.admin_notes = admin_notes;
    if (status === 'responded') updates.responded_at = new Date().toISOString();

    const { data, error } = await supabase
      .from('contact_submissions')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },
};

// ============================================
// PRICING
// ============================================

export interface Pricing {
  id?: string;
  service_type: string;
  service_name: string;
  base_price: number;
  currency?: string;
  description?: string;
  inclusions?: string[];
  is_active?: boolean;
}

export const pricingService = {
  // Get all active pricing
  async getAll() {
    const { data, error } = await supabase
      .from('pricing')
      .select('*')
      .eq('is_active', true)
      .order('service_type', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  // Update pricing
  async update(id: string, pricing: Partial<Pricing>) {
    const { data, error } = await supabase
      .from('pricing')
      .update(pricing)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Create pricing
  async create(pricing: Pricing) {
    const { data, error } = await supabase
      .from('pricing')
      .insert([pricing])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },
};

// ============================================
// FILE STORAGE
// ============================================

export const storageService = {
  // Upload file to storage
  async uploadFile(bucket: string, path: string, file: File) {
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(path, file, {
        cacheControl: '3600',
        upsert: false
      });
    
    if (error) throw error;
    return data;
  },

  // Get public URL for file
  getPublicUrl(bucket: string, path: string) {
    const { data } = supabase.storage
      .from(bucket)
      .getPublicUrl(path);
    
    return data.publicUrl;
  },

  // Delete file from storage
  async deleteFile(bucket: string, path: string) {
    const { error } = await supabase.storage
      .from(bucket)
      .remove([path]);
    
    if (error) throw error;
  },
};

// ============================================
// ADMIN SETTINGS
// ============================================

export const settingsService = {
  // Get setting by key
  async get(key: string) {
    const { data, error } = await supabase
      .from('admin_settings')
      .select('*')
      .eq('setting_key', key)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Update setting
  async update(key: string, value: any) {
    const { data, error } = await supabase
      .from('admin_settings')
      .upsert({
        setting_key: key,
        setting_value: value
      })
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },
};
