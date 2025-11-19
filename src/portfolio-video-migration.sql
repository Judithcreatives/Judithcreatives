-- Migration to add video support to portfolio table
-- Run this SQL in your Supabase SQL Editor if you already have the portfolio table

-- Add media_type column
ALTER TABLE portfolio 
ADD COLUMN IF NOT EXISTS media_type TEXT DEFAULT 'image' CHECK (media_type IN ('image', 'video'));

-- Make image_url nullable
ALTER TABLE portfolio 
ALTER COLUMN image_url DROP NOT NULL;

-- Update existing records to have media_type = 'image'
UPDATE portfolio 
SET media_type = 'image' 
WHERE media_type IS NULL;

-- Add index for media_type
CREATE INDEX IF NOT EXISTS idx_portfolio_media_type ON portfolio(media_type);

-- Drop old constraint if it exists and add new constraint
ALTER TABLE portfolio DROP CONSTRAINT IF EXISTS portfolio_media_check;
ALTER TABLE portfolio ADD CONSTRAINT portfolio_media_check CHECK (
  (media_type = 'image' AND image_url IS NOT NULL) OR
  (media_type = 'video' AND video_url IS NOT NULL)
);

-- Verify the changes
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'portfolio' 
AND column_name IN ('image_url', 'video_url', 'media_type');
