# Video Upload Guide for Judith Creatives Portfolio

## Overview
The portfolio upload system now supports both **images** and **videos**, making it perfect for showcasing your videography work.

## How to Upload Videos

1. **Login to Admin Panel**
   - Go to your website and click the "Admin" button (bottom right)
   - Sign in with your admin credentials

2. **Navigate to Portfolio Tab**
   - In the admin dashboard, click on "Portfolio" in the sidebar

3. **Upload Your Video**
   - Click "Select Image or Video"
   - Choose your video file (MP4, MOV, or WebM)
   - Enter a title (e.g., "Sarah & John's Wedding Film")
   - Select the appropriate category
   - Add an optional description
   - Click "Upload Portfolio Item"

## Supported Video Formats
- **MP4** (recommended)
- **MOV**
- **WebM**
- Maximum file size: **100MB**

## Best Practices

### Video File Size
- Keep videos under 100MB for faster uploads and better performance
- Consider compressing larger videos using tools like:
  - HandBrake (free)
  - Adobe Media Encoder
  - Online tools like Clipchamp

### Video Quality
- **Resolution**: 1080p (1920x1080) is recommended
- **Frame Rate**: 24fps or 30fps
- **Bitrate**: 5-10 Mbps for good quality at reasonable file size

### Organization
- Use descriptive titles for easy management
- Choose the correct category (weddings, brand-videos, etc.)
- Add descriptions to provide context about the project

## How Videos Appear

### Portfolio Page
- Videos show with a **play button overlay**
- Clicking opens the video in a full modal player
- Visitors can play, pause, and control volume

### Admin Dashboard
- Videos display with **video controls** for preview
- Labeled with a "Video" badge
- Can be deleted just like images

## Database Migration

If you already have a portfolio table in Supabase, run the migration:

1. Go to Supabase Dashboard → SQL Editor
2. Copy and paste the contents of `portfolio-video-migration.sql`
3. Click "Run" to execute the migration

## Troubleshooting

### Upload Fails
- Check file size (must be under 100MB)
- Ensure you have Supabase storage bucket named "portfolio" with public access
- Verify the video format is MP4, MOV, or WebM

### Video Doesn't Play
- Try converting to MP4 format (most compatible)
- Ensure browser is up to date
- Check if video is properly uploaded in Supabase Storage

### Slow Upload
- Large videos take time to upload
- Consider compressing the video
- Ensure stable internet connection

## Storage Management

Videos take more space than images. Monitor your Supabase storage:

1. Go to Supabase Dashboard → Storage
2. Check "portfolio" bucket usage
3. Upgrade plan if needed (free tier: 1GB storage)

## Tips for Showcasing Videos

1. **Upload trailer/highlight reels** rather than full-length videos
2. **Keep videos under 3-5 minutes** for better engagement
3. **Create thumbnails** from key moments in your videos
4. **Organize by category** to help clients find relevant work
5. **Add detailed descriptions** to tell the story behind each project

---

**Need Help?** Contact your web developer or check the Supabase documentation for storage management.
