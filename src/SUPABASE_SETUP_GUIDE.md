# Supabase Setup Guide for Judith Creatives

This guide will help you set up the complete Supabase backend for the Judith Creatives website.

## Step 1: Run the Database Schema

1. Open your Supabase project dashboard at [https://supabase.com/dashboard](https://supabase.com/dashboard)
2. Go to the **SQL Editor** (in the left sidebar)
3. Click **New Query**
4. Copy the entire contents of the `supabase-schema.sql` file
5. Paste it into the SQL editor
6. Click **Run** or press `Ctrl/Cmd + Enter`

This will create all the necessary tables:
- ✅ bookings
- ✅ services
- ✅ portfolio
- ✅ courses
- ✅ course_enrollments
- ✅ testimonials
- ✅ contact_submissions
- ✅ admin_settings
- ✅ pricing

It will also insert sample data to help you get started!

## Step 2: Create Storage Buckets

1. In your Supabase dashboard, go to **Storage** (in the left sidebar)
2. Click **New bucket** and create the following buckets:

### Portfolio Bucket
- Name: `portfolio`
- Public bucket: ✅ Yes
- File size limit: 50 MB
- Allowed MIME types: `image/*`, `video/*`

### Courses Bucket
- Name: `courses`
- Public bucket: ✅ Yes
- File size limit: 50 MB
- Allowed MIME types: `image/*`, `video/*`

### Testimonials Bucket
- Name: `testimonials`
- Public bucket: ✅ Yes
- File size limit: 5 MB
- Allowed MIME types: `image/*`

## Step 3: Set Storage Policies

For each bucket you created, set up public read access:

1. Click on the bucket name
2. Go to **Policies** tab
3. Click **New Policy**
4. Choose **For full customization** → Select **SELECT**
5. Name it: "Public Access"
6. Policy definition:
```sql
true
```
7. Click **Review** then **Save policy**

Repeat this for all three buckets (portfolio, courses, testimonials).

## Step 4: Verify Your Setup

Go back to the **SQL Editor** and run this query to check your tables:

```sql
SELECT 
  'bookings' as table_name, count(*) as records FROM bookings
UNION ALL
SELECT 'services', count(*) FROM services
UNION ALL
SELECT 'portfolio', count(*) FROM portfolio
UNION ALL
SELECT 'courses', count(*) FROM courses
UNION ALL
SELECT 'testimonials', count(*) FROM testimonials
UNION ALL
SELECT 'pricing', count(*) FROM pricing;
```

You should see sample data in most tables!

## Step 5: Test the Integration

Your website is now connected to Supabase! Here's what you can do:

### Test Bookings
1. Go to the **Booking** page on your website
2. Fill out the booking form and submit
3. Check your Supabase dashboard → **Table Editor** → **bookings** table
4. You should see the new booking!

### Test Contact Form
1. Go to the **Contact** page
2. Submit a message
3. Check **contact_submissions** table in Supabase

### View Sample Data
- Navigate to **Services** page to see the sample services
- Visit **Portfolio** to see sample work
- Check **Courses** to see sample courses

## Step 6: Admin Dashboard

The Admin Dashboard is now fully functional! Click the gear icon button in the bottom-right corner to access it.

### Admin Features:
- **Dashboard**: View stats and recent activity
- **Bookings**: Approve, reject, or manage bookings
- **Pricing**: Update service pricing
- **Services**: Add, edit, or delete services
- **Portfolio**: Upload new work (requires storage bucket)
- **Courses**: Manage online courses
- **Settings**: Configure notifications and preferences

## Database Structure

### Bookings
Stores all booking requests from clients with status tracking (pending, approved, rejected, completed, cancelled).

### Services
Your service offerings with pricing, features, and category organization.

### Portfolio
Your work showcase with categorization and featured items.

### Courses
Online courses with pricing, curriculum, and enrollment tracking.

### Course Enrollments
Tracks student enrollments and progress.

### Testimonials
Client reviews and testimonials with approval system.

### Contact Submissions
Messages from the contact form with status tracking.

### Pricing
Pricing information for different services.

### Admin Settings
Store configuration like email notifications, social media links, etc.

## Security Notes

### Row Level Security (RLS)
All tables have RLS enabled with appropriate policies:
- Public can READ active services, portfolio, courses, and approved testimonials
- Public can INSERT bookings, contact submissions, and course enrollments
- Admin operations require authentication (to be implemented)

### Future Enhancements
For production, you should:
1. Set up proper admin authentication using Supabase Auth
2. Add admin-only policies for UPDATE and DELETE operations
3. Enable email notifications using Supabase Edge Functions
4. Add payment integration for course enrollments
5. Implement real-time updates for the admin dashboard

## Troubleshooting

### Error: "relation does not exist"
- Make sure you ran the complete SQL schema
- Check the Table Editor to verify tables were created

### Error: "permission denied for table"
- Check your RLS policies
- Ensure public policies are set for appropriate operations

### Storage Upload Fails
- Verify storage buckets are created and public
- Check file size limits
- Ensure MIME types are allowed

### Cannot See Data
- Check Table Editor to verify data was inserted
- Verify RLS policies allow public read access
- Check browser console for errors

## Support

If you encounter any issues:
1. Check the Supabase dashboard logs
2. Inspect browser console for errors
3. Verify your environment variables are set correctly
4. Check that your Supabase project is active

---

🎉 **Congratulations!** Your Judith Creatives website is now powered by Supabase with a complete backend system for managing bookings, services, portfolio, courses, and more!
