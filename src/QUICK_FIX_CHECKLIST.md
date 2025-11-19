# ✅ Quick Fix Checklist - RLS Issues

## Follow these steps in order:

### □ Step 1: Open Supabase SQL Editor
- [ ] Go to your Supabase project dashboard
- [ ] Click **SQL Editor** in left sidebar
- [ ] Click **New query**

### □ Step 2: Run the Fix SQL
- [ ] Open the file `FIX_RLS_POLICIES.sql` in this project
- [ ] Copy ALL the contents (Ctrl+A, Ctrl+C)
- [ ] Paste into Supabase SQL Editor
- [ ] Click **Run** button
- [ ] Wait for "Success. No rows returned" message

### □ Step 3: Check Storage Buckets
- [ ] Go to **Storage** in Supabase left sidebar
- [ ] Verify these buckets exist:
  - [ ] `portfolio` bucket exists
  - [ ] `courses` bucket exists  
  - [ ] `testimonials` bucket exists

### □ Step 4: Make Buckets Public
For each bucket (`portfolio`, `courses`, `testimonials`):
- [ ] Click on bucket name
- [ ] Click Settings icon (⚙️) or three dots (...)
- [ ] Toggle **"Public bucket"** to ON
- [ ] Click Save/Confirm

### □ Step 5: Test Booking Form
- [ ] Go to your website booking page
- [ ] Fill out form with test data
- [ ] Click "Submit Booking Request"
- [ ] Should see success message ✅
- [ ] Go to Admin Dashboard → Bookings tab
- [ ] Verify booking appears in list ✅

### □ Step 6: Test Meeting Request
- [ ] Go to booking page
- [ ] Fill out form completely
- [ ] Click "Book a Meeting First" button
- [ ] Should see success message ✅
- [ ] Go to Admin Dashboard → Bookings tab
- [ ] Verify meeting request appears (with "MEETING REQUEST:" in message) ✅

### □ Step 7: Test Portfolio Upload
- [ ] Go to Admin Dashboard
- [ ] Click **Portfolio** tab
- [ ] Click "Select Image or Video"
- [ ] Choose a small test image (under 5MB)
- [ ] Enter a title and select category
- [ ] Click "Upload Portfolio Item"
- [ ] Should see success message ✅
- [ ] Image should appear in grid below ✅

### □ Step 8: Clean Up Test Data
- [ ] Delete test bookings from admin panel
- [ ] Delete test portfolio item if needed
- [ ] Ready to use! 🎉

---

## ⚠️ If Something Fails:

### Booking/Meeting not appearing in admin?
→ Re-run the SQL script from Step 2

### Portfolio upload fails?
→ Check that `portfolio` bucket is PUBLIC (Step 4)

### Still getting errors?
→ Open browser console (F12) and screenshot the error
→ Check `URGENT_FIX_GUIDE.md` for detailed troubleshooting

---

## 🎯 Success Criteria

All three should work:
- ✅ Bookings save and appear in admin dashboard
- ✅ Meeting requests save and appear in admin dashboard  
- ✅ Portfolio uploads succeed and files are visible

Once all three work, you're done! 🎊
