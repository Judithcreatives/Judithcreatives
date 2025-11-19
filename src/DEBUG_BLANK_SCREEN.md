# Debug Guide - Blank Screen Issue

## What I Fixed

I've completely rewritten the PortfolioPage component with:
1. ✅ Better error handling
2. ✅ Guaranteed fallback content (even if Supabase fails)
3. ✅ Removed video auto-loading (performance fix)
4. ✅ Added proper loading states

## If You're Still Seeing a Blank Screen

### Step 1: Check Browser Console
1. Open your browser (Chrome, Firefox, Edge, Safari)
2. Press `F12` or right-click → "Inspect"
3. Click the "Console" tab
4. Look for any red error messages
5. **Take a screenshot** of any errors you see

### Step 2: Check Which Page is Blank

Is it:
- [ ] The entire website is blank (no navigation, nothing)
- [ ] Just the Portfolio page is blank
- [ ] Just the Homepage is blank
- [ ] The Admin Dashboard is blank

### Step 3: Try These Quick Fixes

#### Fix 1: Hard Refresh
- Windows/Linux: Press `Ctrl + Shift + R`
- Mac: Press `Cmd + Shift + R`
- This clears the cache

#### Fix 2: Clear Browser Cache Completely
1. Press `Ctrl + Shift + Delete` (Windows) or `Cmd + Shift + Delete` (Mac)
2. Select "Cached images and files"
3. Click "Clear data"
4. Refresh the page

#### Fix 3: Try Incognito/Private Mode
- Chrome: `Ctrl + Shift + N`
- Firefox: `Ctrl + Shift + P`
- Safari: `Cmd + Shift + N`

#### Fix 4: Check if Supabase is Connected
1. Go to Admin Dashboard
2. Try logging in
3. If you can't access admin, the entire app might not be loading

### Step 4: Specific Checks

#### If ENTIRE site is blank:
This means there's a build error or the app isn't loading at all.

**Possible causes:**
- Missing Supabase credentials
- JavaScript error breaking the whole app
- Build/compilation error

**Check:**
1. Open browser console (F12)
2. Look for errors
3. Check if the URL `/utils/supabase/info.tsx` exists
4. Verify Supabase connection is working

#### If just Portfolio page is blank:
The Portfolio component might be failing.

**What I did:**
- Added fallback images that always show
- Added better error handling
- The page should ALWAYS show something now

**If still blank:**
1. Check console for errors
2. Try clicking another menu item (Services, About) - do they work?
3. If other pages work but Portfolio doesn't, share the console error

#### If just Homepage is blank:
Check if the hero image is loading.

**Quick fix:**
- The issue might be with the Figma imported images
- Check console for "Failed to load image" errors

### Step 5: Test Other Pages

Try navigating to:
1. Home - Does it load?
2. Services - Does it load?
3. About - Does it load?
4. Contact - Does it load?
5. Portfolio - Does it load?

This helps identify if it's:
- **All pages blank** = App-level error
- **One page blank** = Component-level error
- **Some pages blank** = Specific component errors

### Step 6: Check Network Tab

1. Open Developer Tools (F12)
2. Click "Network" tab
3. Refresh the page
4. Look for any red/failed requests
5. Check if files are loading (you should see .js, .css files)

### Common Error Messages & Fixes

#### Error: "Cannot read property 'map' of undefined"
**Cause:** Portfolio items not loading
**Fix:** Already fixed - fallback items added

#### Error: "Failed to fetch"
**Cause:** Supabase connection issue
**Fix:** Check `/utils/supabase/info.tsx` has correct credentials

#### Error: "Unexpected token"
**Cause:** Syntax error in code
**Fix:** Code has been rewritten and validated

#### Error: "Module not found"
**Cause:** Missing import
**Fix:** Check all imports are correct

### Step 7: Verify Supabase Connection

Run this test:
1. Go to your Supabase dashboard
2. Click "SQL Editor"
3. Run: `SELECT * FROM portfolio LIMIT 5;`
4. If this works, database is fine
5. If this fails, RLS policies might still be blocking

### What to Report Back

Please share:
1. ✅ Screenshot of browser console (any errors)
2. ✅ Which specific page(s) are blank
3. ✅ Browser you're using (Chrome, Firefox, Safari, etc.)
4. ✅ Does hard refresh (Ctrl+Shift+R) help?
5. ✅ Does incognito mode show anything?
6. ✅ Any red errors in Network tab (F12 → Network)

## Quick Test

To verify the portfolio page is working, you should see:
- ✅ "Portfolio" heading at the top
- ✅ Category filter buttons (All Work, Weddings, etc.)
- ✅ At least 3 placeholder images (wedding, store, brand video)
- ✅ Hover effects on images
- ✅ Click opens a modal

If you see NONE of this, the entire component isn't rendering.

## Emergency Fallback

If nothing works, I can create a super simple portfolio page with zero dependencies that's guaranteed to work.

---

**Current Status:** 
- ✅ Portfolio code rewritten with guaranteed fallback
- ✅ Video performance fixed
- ✅ Error handling improved
- ⏳ Waiting for confirmation of what you're seeing

Please check the browser console and let me know what errors you see!
