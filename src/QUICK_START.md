# 🚀 Quick Start Guide - Judith Creatives Supabase Setup

## ✅ Step-by-Step Setup (5 minutes)

### 1️⃣ Open Supabase SQL Editor
1. Go to [https://supabase.com/dashboard](https://supabase.com/dashboard)
2. Select your project
3. Click **SQL Editor** in the left sidebar
4. Click **New Query**

### 2️⃣ Copy & Run the Schema
1. Open the `supabase-schema.sql` file in this project
2. **Select all** the SQL code (`Ctrl/Cmd + A`)
3. **Copy** it (`Ctrl/Cmd + C`)
4. **Paste** into the Supabase SQL Editor
5. Click **Run** (or press `Ctrl/Cmd + Enter`)

✅ **Done!** All tables are now created with sample data.

### 3️⃣ Create Storage Buckets
1. Go to **Storage** in the left sidebar
2. Click **New bucket**

**Create 3 buckets:**

| Bucket Name | Public | Purpose |
|-------------|--------|---------|
| `portfolio` | ✅ Yes | Portfolio images/videos |
| `courses` | ✅ Yes | Course thumbnails |
| `testimonials` | ✅ Yes | Client photos |

For each bucket:
- Name: enter the bucket name
- Toggle "Public bucket" to **ON**
- Click **Create bucket**

### 4️⃣ Set Storage Policies
For **each** of the 3 buckets:
1. Click on the bucket name
2. Go to **Policies** tab
3. Click **New Policy**
4. Select **For full customization**
5. Choose **SELECT** (read access)
6. Name: `Public Access`
7. In the policy definition box, type: `true`
8. Click **Review** → **Save policy**

### 5️⃣ Test Your Setup ✨
Run this query in the SQL Editor to verify:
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
SELECT 'testimonials', count(*) FROM testimonials;
```

You should see data in each table! 🎉

---

## 📊 What's Now Working

### ✅ Frontend → Database Integration
- **Homepage**: Loads testimonials from Supabase
- **Booking Form**: Saves bookings to database
- **Contact Form**: Saves messages to database
- **Portfolio**: Ready to load from database
- **Services**: Ready to load from database
- **Courses**: Ready to load from database

### ✅ Admin Dashboard
Click the **gear icon** (⚙️) in the bottom-right corner to access the admin panel where you can:
- View all bookings
- Manage services
- Upload portfolio items
- Manage courses
- View contact submissions

---

## 🎯 Next Steps

### Test Bookings
1. Go to **Booking** page
2. Fill out the form
3. Submit
4. Check Supabase → **Table Editor** → **bookings** table
5. You should see your booking!

### Test Contact Form
1. Go to **Contact** page
2. Send a message
3. Check **contact_submissions** table

### View Sample Data
- **Services Page**: See sample services
- **Portfolio**: See sample portfolio items
- **Courses**: See sample courses

---

## 📚 Helpful Resources

- **Usage Examples**: See `SUPABASE_USAGE_EXAMPLES.md` for code examples
- **Full Setup Guide**: See `SUPABASE_SETUP_GUIDE.md` for detailed info
- **Supabase Docs**: [https://supabase.com/docs](https://supabase.com/docs)

---

## 🆘 Troubleshooting

### "Table does not exist" error
→ Run the `supabase-schema.sql` file in SQL Editor

### "Permission denied" error
→ Check your RLS policies are set correctly

### Upload fails
→ Make sure storage buckets are public and have SELECT policies

### Can't see data
→ Verify sample data was inserted by running the test query above

---

## 🎨 Database Tables Created

| Table | Purpose | Sample Data |
|-------|---------|-------------|
| **bookings** | Client booking requests | ✅ |
| **services** | Your service offerings | ✅ 5 services |
| **portfolio** | Your work showcase | ✅ 4 items |
| **courses** | Online courses | ✅ 2 courses |
| **course_enrollments** | Student enrollments | — |
| **testimonials** | Client reviews | ✅ 3 reviews |
| **contact_submissions** | Contact form messages | — |
| **pricing** | Service pricing | — |
| **admin_settings** | Site configuration | ✅ |

---

**That's it!** Your Judith Creatives website is now fully connected to Supabase with a complete backend system. 🎉
