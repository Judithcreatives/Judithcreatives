# Portfolio Video Support Update

## Summary
Updated the Judith Creatives portfolio system to support **video uploads** in addition to images, perfect for showcasing videography work.

## What Changed

### 1. Database Schema (`/lib/supabase.ts`)
- **Updated `PortfolioItem` interface**:
  - Made `image_url` optional
  - Added `media_type` field ('image' | 'video')
  - Both image and video URLs now properly supported

### 2. Admin Dashboard (`/components/AdminDashboard.tsx`)
- **Enhanced Upload Form**:
  - File input now accepts both images and videos (`accept="image/*,video/*"`)
  - Automatic media type detection from file MIME type
  - Proper storage of video_url or image_url based on file type
  - Updated help text to mention video formats
  
- **Portfolio Grid Display**:
  - Videos display with `<video>` tag and controls
  - Images display with `<img>` tag
  - "Video" badge shown on video items
  - Proper handling of both media types

### 3. Portfolio Page (`/components/PortfolioPage.tsx`)
- **Grid View**:
  - Videos show thumbnail with play button overlay
  - Images display as before
  - Hover effects work for both media types
  
- **Modal View**:
  - Videos open in modal with full video player controls
  - Images open in modal as before
  - Title and description shown below media
  - Changed from `selectedImage` to `selectedItem` for better media handling

### 4. Database Files

#### `/supabase-schema.sql`
- Made `image_url` nullable
- Added `media_type` column (default: 'image')
- Added constraint to ensure either image_url or video_url is present
- Added index on media_type for better query performance

#### `/portfolio-video-migration.sql` (NEW)
- Migration script for existing databases
- Adds media_type column
- Makes image_url nullable
- Updates existing records
- Adds necessary indexes and constraints

### 5. Documentation

#### `/VIDEO_UPLOAD_GUIDE.md` (NEW)
Complete guide for Judith including:
- Step-by-step upload instructions
- Supported formats and sizes
- Best practices for video optimization
- Troubleshooting tips
- Storage management advice

## File Sizes & Formats

### Supported Video Formats
- MP4 (recommended)
- MOV
- WebM

### Recommended Specs
- **Max Size**: 100MB
- **Resolution**: 1080p (1920x1080)
- **Frame Rate**: 24-30fps
- **Bitrate**: 5-10 Mbps

## How It Works

### Upload Process
1. Admin selects video file in admin panel
2. System detects media type (video vs image)
3. File uploaded to Supabase storage `portfolio` bucket
4. Public URL generated
5. Database record created with:
   - Title, category, description
   - `video_url` (for videos) or `image_url` (for images)
   - `media_type` set to 'video' or 'image'

### Display Process
1. Portfolio page loads items from database
2. System checks `media_type` field
3. Renders appropriate tag:
   - `<video>` for videos (with play button overlay)
   - `<img>` for images
4. Modal opens with full media player or image viewer

## Migration Steps

For existing Judith Creatives installations:

1. **Backup Database** (recommended)
2. **Run Migration**:
   ```sql
   -- In Supabase SQL Editor
   -- Copy contents of portfolio-video-migration.sql
   -- Execute
   ```
3. **Verify Changes**:
   - Check portfolio table structure
   - Ensure existing items still display
4. **Upload Test Video**:
   - Login to admin panel
   - Try uploading a small test video
   - Verify it appears correctly

## Benefits

1. **Perfect for Videographers**: Showcase video work directly
2. **No External Hosting**: Videos stored in Supabase
3. **Easy Management**: Upload videos same way as images
4. **Professional Display**: Videos with play buttons and controls
5. **SEO Friendly**: Keep content on your own domain

## Technical Notes

- Videos stored in same `portfolio` bucket as images
- File naming: `timestamp-filename.ext`
- Public URLs generated automatically
- No thumbnail generation (uses video first frame)
- Autoplay on modal open for better UX
- Responsive video player for all devices

## Future Enhancements (Optional)

Consider adding:
- Video thumbnail generation
- Progress bar during upload
- Video compression on upload
- Multiple video quality options
- Vimeo/YouTube embed support
- Video preview before upload

---

**Status**: ✅ Complete and Ready to Use
**Tested**: File upload, display, modal view, admin management
**Compatible**: All modern browsers with HTML5 video support
