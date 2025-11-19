# Judith Creatives Admin Guide

## Admin Access & Security

### Login Credentials
- **URL**: Navigate to the admin panel by hovering over the bottom-right corner (hidden admin button)
- **Email**: admin@judithcreatives.com
- **Password**: judith2024admin

**Important**: Change these credentials in production by modifying `/components/AdminLogin.tsx`

### Security Features
- Admin panel requires authentication
- Hidden admin access button (only visible on hover)
- Session-based access (reloads clear the session)
- For production, implement Supabase Auth for better security

---

## Contact Information Updates

### Current Contact Details
- **Phone**: +234 905 204 2520
- **Location**: Port Harcourt, Rivers State
- **Email**: hello@judithcreatives.com

These are displayed on:
- Contact Page
- Footer (if applicable)

---

## Brand Positioning

### Current Messaging
Judith is positioned as:
- An award-winning videographer and photographer
- Fast-rising star in Port Harcourt
- Well-known name in the city
- Multiple prestigious awards recipient
- Professional and sought-after creative

### Awards Listed
1. **Best Emerging Videographer** - Port Harcourt Creative Awards (2024)
2. **Excellence in Wedding Photography** - Rivers State Media Excellence Awards (2024)
3. **Rising Star Award** - Nigerian Photographers Guild (2023)

---

## Video Testimonials

### How to Add Video Testimonials

1. **Upload Video to Supabase Storage**:
   - Go to your Supabase Dashboard
   - Navigate to Storage → testimonials bucket
   - Upload your video file
   - Copy the public URL

2. **Add to Database**:
   - Go to Table Editor → testimonials table
   - Click "Insert row"
   - Fill in:
     - `name`: Client name
     - `content`: Testimonial text
     - `rating`: 1-5 stars
     - `video_url`: Paste the video URL from storage
     - `is_video`: Check this box (set to true)
     - `is_featured`: If you want it on homepage
     - `is_approved`: Must be true to show publicly

3. **Video will display automatically** on the homepage with a video player

### Database Schema Update Required
Run this SQL in your Supabase SQL Editor if not already done:

```sql
-- Add video support to testimonials table
ALTER TABLE testimonials ADD COLUMN IF NOT EXISTS video_url TEXT;
ALTER TABLE testimonials ADD COLUMN IF NOT EXISTS is_video BOOLEAN DEFAULT false;
```

---

## Adding Your Own Content

### Replace Placeholder Images

1. **Portfolio Images**:
   - Upload to Supabase Storage → portfolio bucket
   - Update portfolio table with your image URLs

2. **Hero Background**:
   - Replace `figma:asset/187e036eae677ec5eb0fdc40a8af6e799d71287c.png` in `/components/HomePage.tsx`
   - Upload your video/image to Supabase Storage
   - Update the import path

3. **About Page Image**:
   - Replace `figma:asset/a38a5c9bc366c63b97f14ed92b01661ea2ab5585.png` in `/components/HomePage.tsx` and `/components/AboutPage.tsx`

### Adding Real Videos

For hero video background:
1. Upload video to Supabase Storage
2. In `/components/HomePage.tsx`, replace the `<ImageWithFallback>` component with:

```tsx
<video
  autoPlay
  loop
  muted
  playsInline
  className="w-full h-full object-cover"
>
  <source src="YOUR_VIDEO_URL" type="video/mp4" />
</video>
```

---

## Admin Dashboard Features

### Bookings Management
- View all booking requests
- Approve/reject bookings
- Delete bookings
- View client details and event information

### Services Management
- Create new services
- Edit service prices and descriptions
- Activate/deactivate services
- Delete services

### Portfolio Management
- Upload portfolio items via Supabase Storage
- Delete portfolio items
- Organize by category

### Courses Management
- Create online courses
- Set pricing and duration
- Activate/deactivate courses
- Track enrollments

### Settings
- Email notifications
- Profile settings
- Update business information

---

## Next Steps

### For Launch:
1. ✅ Update phone number to +234 905 204 2520
2. ✅ Change location to Port Harcourt, Rivers State
3. ✅ Add award information
4. ✅ Remove "8 years experience" reference
5. ✅ Add video testimonial support
6. ⏳ Upload your actual photos/videos to replace placeholders
7. ⏳ Add real portfolio items in Supabase
8. ⏳ Add real services with your pricing
9. ⏳ Create your courses in the admin panel
10. ⏳ Update social media handles

### Security Enhancements:
- Implement Supabase Auth for admin authentication
- Set up proper RLS (Row Level Security) policies
- Use environment variables for sensitive data
- Enable HTTPS in production

### SEO & Marketing:
- Add meta tags for social sharing
- Create Google Analytics integration
- Set up Facebook Pixel (if needed)
- Add schema.org markup for rich snippets

---

## Support

For technical support or questions:
- Check the Supabase documentation: https://supabase.com/docs
- Review the existing code comments
- Test all features in the admin dashboard before launch

**Remember**: Always backup your database before making major changes!
