# Judith Creatives - Professional Photography & Videography Website

A premium, cinematic website for Judith Creatives featuring elegant purple and red brand styling with complete backend functionality powered by Supabase.

## 🌟 Features

### 8 Complete Pages
1. **Homepage** - Hero video background, featured categories, testimonials, CTA
2. **Services** - Catalogue-style layout with pricing and booking CTAs
3. **Portfolio** - Filterable grids for different categories
4. **Courses** - Online course sales with enrollment system
5. **Booking** - Simple booking system connected to database
6. **About** - Judith's story and rate card
7. **Contact** - Contact form with database integration
8. **Admin Dashboard** - Full admin panel for managing everything

### Backend Features
- ✅ Complete Supabase integration
- ✅ Database with 9 tables (bookings, services, portfolio, courses, testimonials, etc.)
- ✅ File storage for images and videos
- ✅ Row Level Security (RLS) enabled
- ✅ Sample data included
- ✅ Toast notifications
- ✅ Real-time data updates

### Design Features
- ✅ Premium cinematic design
- ✅ Purple and red brand colors with warm tones
- ✅ Motion animations throughout
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Clean typography with lots of whitespace
- ✅ Professional photography integrated
- ✅ Accessible UI with ShadCN components

## 🚀 Quick Start

Your website is **READY TO LAUNCH!** ✨

Supabase is already connected and all database tables are set up with sample data.

### What's Already Working:
1. ✅ Homepage loads testimonials from database
2. ✅ Booking form saves to database
3. ✅ Contact form saves to database
4. ✅ Admin dashboard is functional
5. ✅ Storage buckets are configured
6. ✅ Sample data is loaded

### Access Admin Dashboard:
- Click the gear icon ⚙️ in the bottom-right corner
- Or navigate to the admin page directly

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| `QUICK_START.md` | 5-minute setup guide |
| `LAUNCH_CHECKLIST.md` | Pre-launch checklist |
| `SUPABASE_SETUP_GUIDE.md` | Detailed Supabase setup |
| `SUPABASE_USAGE_EXAMPLES.md` | Code examples |
| `supabase-schema.sql` | Database schema |
| `storage-policies.sql` | Storage bucket policies |

## 🗄️ Database Tables

Your Supabase database includes:

- **bookings** - Client booking requests
- **services** - Service offerings with pricing
- **portfolio** - Work showcase
- **courses** - Online courses
- **course_enrollments** - Student enrollments
- **testimonials** - Client reviews
- **contact_submissions** - Contact form messages
- **pricing** - Service pricing
- **admin_settings** - Site configuration

All tables include sample data to get you started!

## 📦 Storage Buckets

Three storage buckets for file uploads:

- **portfolio** - Portfolio images and videos
- **courses** - Course thumbnails and content
- **testimonials** - Client photos

All buckets are configured with public read access.

## 🎨 Technology Stack

- **Frontend**: React + TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Motion (Framer Motion)
- **UI Components**: ShadCN/UI
- **Backend**: Supabase
- **Database**: PostgreSQL (via Supabase)
- **Storage**: Supabase Storage
- **Forms**: React Hook Form + Zod
- **Notifications**: Sonner (toast)

## 🔑 Key Features

### For Visitors
- Browse services and pricing
- View portfolio by category
- Read client testimonials
- Book sessions online
- Enroll in courses
- Contact Judith directly

### For Judith (Admin)
- Manage bookings (approve/reject)
- Update services and pricing
- Upload portfolio items
- Manage courses
- View contact submissions
- Update site settings

## 📱 Pages Overview

### Homepage
- Cinematic hero with Judith's photo
- Featured service categories
- About section with professional photo
- Client testimonials (from database)
- Course highlight section
- Call-to-action

### Services
- Service catalog layout
- Pricing and features
- Book now CTAs
- Category filtering

### Portfolio
- Masonry grid layout
- Category filters (weddings, store launches, brand videos, modelling, birthdays)
- Lightbox view
- Loads from database

### Courses
- Course listings
- Enrollment system
- Course details
- Pricing

### Booking
- Multi-step form
- Service selection
- Date picker
- Budget selection
- Saves to database
- Success confirmation

### About
- Judith's story
- Professional photo
- Rate card
- Credentials

### Contact
- Contact form
- Contact information
- Social media links
- Location (optional)
- Saves to database

### Admin Dashboard
- Overview stats
- Bookings management
- Services management
- Portfolio uploads
- Course management
- Pricing updates
- Settings

## 🎯 Next Steps

1. **Review Content**: Update services, portfolio, and courses with real content
2. **Test Everything**: Use the launch checklist in `LAUNCH_CHECKLIST.md`
3. **Update Testimonials**: Replace sample testimonials with real ones
4. **Launch**: Share your website and start accepting bookings!

## 🆘 Support

If you encounter any issues:

1. Check the browser console for errors
2. Review `SUPABASE_SETUP_GUIDE.md`
3. Check Supabase dashboard for data
4. Verify all SQL scripts were run
5. Ensure storage buckets have public policies

## 📊 Sample Data

The database includes sample data for:
- 5 services (weddings, store launches, brand videos, modelling, birthdays)
- 4 portfolio items
- 2 courses
- 3 testimonials
- Admin settings

You can edit or delete this sample data via the Admin Dashboard.

## 🔐 Security

- Row Level Security (RLS) enabled on all tables
- Public can only read public data
- Admin operations require authentication
- API keys are server-side only
- HTTPS enabled by default

## 🎨 Brand Colors

- Primary: Purple (#A855F7)
- Accent: Red/Warm tones
- Background: Clean white with subtle grays
- Typography: Serif for headings, sans-serif for body

## ✨ Design Philosophy

**Minimal. Elegant. Premium. Cinematic.**

The design emphasizes:
- Visual storytelling
- Lots of whitespace
- High-quality imagery
- Smooth animations
- Easy navigation
- Clear CTAs

---

## 🎉 Congratulations!

Your professional photography and videography website is ready to launch! 

Start accepting bookings, showcasing your work, and selling courses today! 🚀

---

**Built with ❤️ for Judith Creatives**
