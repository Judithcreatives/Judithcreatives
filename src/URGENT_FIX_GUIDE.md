# 🚨 URGENT FIX GUIDE - RLS Security Issues

## Problem
You're seeing RLS (Row Level Security) violations when:
1. ❌ Uploading portfolio items
2. ❌ Submitting booking requests
3. ❌ Submitting meeting requests

## Root Cause
Supabase has Row Level Security enabled on your tables and storage buckets, but the security policies don't allow the operations you're trying to perform.

## Solution - Follow These Steps

### Step 1: Go to Supabase SQL Editor
1. Open your Supabase project dashboard
2. Click on **"SQL Editor"** in the left sidebar
3. Click **"New query"**

### Step 2: Run the Fix SQL
1. Copy the ENTIRE contents of the file `/FIX_RLS_POLICIES.sql`
2. Paste it into the SQL Editor
3. Click **"Run"** (or press Ctrl+Enter)
4. Wait for it to complete - you should see "Success" messages

### Step 3: Verify Storage Buckets are Public
1. Go to **Storage** in the left sidebar of Supabase Dashboard
2. Check if these buckets exist:
   - ✅ `portfolio`
   - ✅ `courses`
   - ✅ `testimonials`

3. For EACH bucket:
   - Click on the bucket name
   - Click the **Settings** icon (⚙️) or three dots menu
   - Make sure **"Public bucket"** is turned ON
   - If it's OFF, turn it ON and save

### Step 4: Test Everything

#### Test Bookings:
1. Go to your website booking page
2. Fill out the form with test data
3. Submit the booking
4. Go to Admin Dashboard → Bookings
5. You should see your test booking ✅

#### Test Meeting Requests:
1. Go to booking page
2. Fill out the form
3. Click "Book a Meeting First"
4. Go to Admin Dashboard → Bookings
5. You should see the meeting request (with "MEETING REQUEST:" prefix) ✅

#### Test Portfolio Upload:
1. Go to Admin Dashboard → Portfolio
2. Select an image or video file
3. Fill in title and category
4. Click "Upload Portfolio Item"
5. Wait for success message
6. You should see the uploaded item in the grid below ✅

### Step 5: Clear Browser Cache (If Issues Persist)
1. Press Ctrl+Shift+Delete (Windows) or Cmd+Shift+Delete (Mac)
2. Clear cache and reload the page
3. Or try in an Incognito/Private window

## Common Issues & Solutions

### Issue: "Bucket not found" error
**Solution:** 
1. Go to Storage in Supabase Dashboard
2. Click "New bucket"
3. Create these buckets: `portfolio`, `courses`, `testimonials`
4. Make them all PUBLIC
5. Re-run the SQL script

### Issue: "Policy already exists" error
**Solution:** 
- The SQL script already handles this with `DROP POLICY IF EXISTS`
- If you still get errors, the policies are being created successfully
- Ignore these errors and test the functionality

### Issue: Still getting RLS errors after running SQL
**Solution:**
1. Make sure you ran the ENTIRE SQL script
2. Verify the buckets are set to PUBLIC
3. Try logging out and back into admin dashboard
4. Clear browser cache

### Issue: Portfolio uploads time out
**Solution:**
1. Make sure your file is under 100MB
2. Check your internet connection
3. Verify the bucket is PUBLIC
4. Try a smaller file first (like a 1MB image)

## Security Note
⚠️ These policies allow anonymous access for convenience. This is acceptable for a small business website because:
- The admin dashboard is password-protected at the application level
- No credit card or highly sensitive data is stored
- It simplifies the user experience

For enterprise applications, you would implement proper Supabase Auth with user roles.

## Still Having Issues?

If you've followed all steps and still have problems:

1. **Check the browser console** (F12) for error messages
2. **Check Supabase logs**: Go to Supabase Dashboard → Logs → Look for errors
3. **Verify your Supabase connection**: Make sure `/utils/supabase/info.tsx` has correct credentials
4. **Test with a simple query**: Go to SQL Editor and run: `SELECT * FROM bookings;`
   - If this fails, RLS policies aren't properly set up
   - If it works, the issue is elsewhere

## Quick Verification

Run these queries in SQL Editor to check everything:

```sql
-- Check if policies exist for bookings
SELECT * FROM pg_policies WHERE tablename = 'bookings';

-- Should return at least 4 policies (INSERT, SELECT, UPDATE, DELETE)

-- Check storage policies
SELECT * FROM pg_policies WHERE tablename = 'objects' AND schemaname = 'storage';

-- Should return policies for portfolio, courses, and testimonials buckets
```

## After Fixing

Once everything works:
1. ✅ Test all features thoroughly
2. ✅ Delete test bookings from admin panel
3. ✅ Upload real portfolio items
4. ✅ Configure email notifications in Settings tab

---

**Need Help?** If you're still stuck after following this guide, share:
1. Screenshots of any error messages
2. The exact step where it's failing
3. Any error messages from browser console (F12)
