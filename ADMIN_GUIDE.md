# 🔐 ADMIN DASHBOARD GUIDE

Complete guide to using the AI Guru Admin Dashboard for managing the platform.

---

## 🎯 Overview

The Admin Dashboard provides comprehensive tools to manage:
- **PDF Textbooks** for each standard and chapter
- **User Management** and analytics
- **Content Management** (subjects, chapters, quizzes)
- **Platform Analytics** and statistics
- **System Settings**

---

## 🚀 Getting Started

### Step 1: Set Admin Password

Add to your `.env.local` file:

```env
ADMIN_SECRET=your_secure_admin_password_here
```

**Important**: Use a strong password! This controls access to all admin features.

### Step 2: Access Admin Panel

Visit: **http://localhost:3000/admin/login**

Enter your `ADMIN_SECRET` password to login.

---

## 📂 Admin Dashboard Features

### 1. **Dashboard** (`/admin/dashboard`)

**Overview Statistics:**
- Total users and active users (last 7 days)
- Total subjects and chapters
- PDFs uploaded count
- Completion rate across platform
- User signup chart (last 30 days)
- Top 10 active users

**Use Cases:**
- Monitor platform growth
- Track user engagement
- Identify top learners

---

### 2. **PDF Management** (`/admin/pdfs`) ⭐ **MOST IMPORTANT**

**Features:**
- View all chapters organized by subject and standard
- Upload PDF textbooks for each chapter
- Delete existing PDFs
- Filter by standard (5-10)
- View upload status (uploaded ✓ / missing ✗)

**How to Upload PDFs:**

1. Navigate to `/admin/pdfs`
2. Find the chapter you want to add a PDF for
3. Click "Upload PDF" button
4. Select your PDF file (max 50MB)
5. Wait for upload to complete
6. PDF will be stored in Supabase and linked to chapter

**PDF Storage:**
- All PDFs are stored in Supabase Storage bucket: `textbooks`
- Path format: `pdfs/{chapterId}/{timestamp}-{filename}.pdf`
- Public URLs are generated automatically
- Metadata saved to MongoDB (URL, size, upload date)

**Supported Formats:**
- PDF files only
- Maximum size: 50MB per file
- Recommended: Optimized PDFs for faster loading

**Best Practices:**
- Name PDFs clearly: `Class10-Math-Chapter1-RealNumbers.pdf`
- Compress PDFs before uploading (use tools like Smallpdf)
- Upload in order (Chapter 1, 2, 3...)
- Test PDF viewing after upload

---

### 3. **User Management** (`/admin/users`)

**Features:**
- View all registered users
- Search by name or email
- Pagination (20 users per page)
- View user details:
  - Name, email, grade
  - Registration date
  - Last active date
  - Profile picture

**Use Cases:**
- Monitor user growth
- Search for specific users
- Track user activity
- Support troubleshooting

**Available Data:**
- Total user count
- User creation dates
- Activity timestamps
- Email addresses (for support)

---

### 4. **Analytics** (`/admin/analytics`)

**Detailed Metrics:**

**User Metrics:**
- Total registered users
- Active users (last 7 days)
- Signup trends (30-day chart)
- User retention data

**Content Metrics:**
- Total subjects
- Total chapters
- PDFs uploaded vs. missing
- Quiz count

**Progress Metrics:**
- Total chapter progress records
- Chapters completed
- Completion rate percentage

**Top Users:**
- 10 most active learners
- Chapters completed by each
- Total study time
- Leaderboard rankings

**Use Cases:**
- Track platform health
- Identify content gaps
- Monitor user engagement
- Plan content strategy

---

## 🗄️ Database Structure

### Collections Modified by Admin:

**1. `chapters` Collection:**
```javascript
{
  _id: ObjectId,
  title: "Chapter Name",
  subjectId: ObjectId,
  standard: 10,
  order: 1,
  pdfUrl: "https://...",      // Added via admin
  pdfSize: 1234567,           // File size in bytes
  pageCount: 0,               // TODO: Auto-extract
  pdfUploadedAt: Date,        // Upload timestamp
  updatedAt: Date
}
```

**2. `users` Collection:**
```javascript
{
  _id: ObjectId,
  name: "Student Name",
  email: "student@example.com",
  grade: "10",
  image: "url",
  createdAt: Date,
  lastActive: Date
}
```

---

## 📦 Supabase Storage Setup

### Create Storage Bucket:

1. Go to Supabase Dashboard
2. Navigate to Storage
3. Click "New Bucket"
4. Bucket name: **textbooks**
5. Make it **Public**
6. Save

### Bucket Policies:

For public read access:

```sql
-- Allow public read
CREATE POLICY "Public read access"
ON storage.objects FOR SELECT
USING (bucket_id = 'textbooks');

-- Allow authenticated upload (admin only in production)
CREATE POLICY "Authenticated upload"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'textbooks');
```

---

## 🔧 API Endpoints

### Admin APIs (Protected by `ADMIN_SECRET`):

**1. GET `/api/admin/users`**
- Fetches paginated user list
- Query params: `page`, `limit`, `search`
- Headers: `x-admin-token: YOUR_ADMIN_SECRET`

**2. GET `/api/admin/pdfs`**
- Fetches all chapters with PDF status
- Query params: `subjectId`, `standard`
- Returns chapters grouped by subject

**3. POST `/api/admin/pdfs`**
- Uploads PDF metadata
- Body: `{ chapterId, pdfUrl, pdfSize, pageCount }`
- Links PDF to chapter

**4. DELETE `/api/admin/pdfs`**
- Removes PDF from chapter
- Query params: `chapterId`
- Unsets PDF fields in database

**5. GET `/api/admin/analytics`**
- Returns platform-wide statistics
- Includes user, content, progress metrics
- Top users leaderboard

---

## 🔒 Security

### Authentication:
- Admin token stored in session storage (client-side)
- All API requests require `x-admin-token` header
- Token verified against `ADMIN_SECRET` env variable

### Best Practices:
1. Use a strong `ADMIN_SECRET` (min 16 characters)
2. Don't share admin credentials
3. Logout after use
4. Change password periodically
5. Monitor admin access logs

### Production Recommendations:
- Implement JWT-based admin authentication
- Add IP whitelisting for admin routes
- Enable 2FA for admin accounts
- Log all admin actions
- Set up admin role-based access (super admin, moderator)

---

## 🎨 Admin UI Features

### Design:
- Dark sidebar navigation
- Clean, modern interface
- Responsive layout
- Real-time data updates

### Navigation Menu:
1. 📊 Dashboard - Overview
2. 👥 Users - User management
3. 📚 Subjects - Content management
4. 📄 PDFs - Textbook uploads ⭐
5. 📈 Analytics - Detailed stats
6. ⚙️ Settings - Platform config

---

## 📊 Monitoring & Analytics

### Key Metrics to Track:

**Daily:**
- New user signups
- PDFs uploaded
- User activity

**Weekly:**
- Active users trend
- Chapter completions
- Top performing chapters

**Monthly:**
- User growth rate
- Content completion rate
- Platform engagement

---

## 🐛 Troubleshooting

### Issue: Can't login to admin
**Solution:**
- Check `ADMIN_SECRET` in `.env.local`
- Clear browser session storage
- Restart dev server

### Issue: PDF upload fails
**Solution:**
- Check Supabase bucket exists (`textbooks`)
- Verify bucket is public
- Check file size (<50MB)
- Ensure PDF format

### Issue: Users not showing
**Solution:**
- Check MongoDB connection
- Verify `ADMIN_SECRET` is correct
- Check browser console for errors

### Issue: Analytics data missing
**Solution:**
- Seed database first (`/api/seed`)
- Check MongoDB collections exist
- Verify data in database

---

## 🚀 Workflow: Adding New Textbooks

### Complete Process:

**1. Prepare PDFs:**
- Collect NCERT textbook PDFs
- Organize by standard (5-10) and subject
- Name consistently
- Compress if needed

**2. Seed Database:**
- Run `/api/seed` to create chapters
- Verify chapters exist in database

**3. Upload PDFs:**
- Login to admin dashboard
- Go to "PDFs" section
- Filter by standard
- Upload each chapter PDF
- Verify upload success

**4. Test Student View:**
- Logout from admin
- Login as student
- Navigate to chapter
- Verify PDF loads correctly

**5. Monitor:**
- Check analytics for usage
- Track download/view stats
- Gather student feedback

---

## 📱 Mobile Admin Access

### Responsive Design:
- Admin dashboard works on tablets
- Not optimized for phones (use desktop/laptop)
- Best experience on screens >1024px

---

## 🔮 Future Enhancements

### Planned Features:
- [ ] Bulk PDF upload
- [ ] PDF preview before upload
- [ ] Auto-extract page count
- [ ] Content versioning
- [ ] Audit logs
- [ ] Admin activity tracking
- [ ] Email notifications
- [ ] Backup/restore tools
- [ ] Content scheduling
- [ ] A/B testing tools

---

## 💡 Tips & Tricks

1. **Upload in Batches**: Focus on one standard at a time
2. **Test Immediately**: Upload, then test in student view
3. **Use Filters**: Filter by standard to find chapters faster
4. **Monitor Analytics**: Check dashboard daily
5. **Backup PDFs**: Keep local copies before uploading
6. **Optimize Files**: Compress PDFs to reduce load times
7. **Standard Naming**: Use consistent file naming convention

---

## 📞 Support

### Common Tasks:

**Add new subject:**
1. Use database tools (MongoDB Compass)
2. Insert into `subjects` collection
3. Refresh admin dashboard

**Edit chapter:**
1. Use MongoDB tools
2. Update `chapters` collection
3. Upload new PDF if needed

**Reset user password:**
1. Use database tools
2. Update user password hash
3. Or implement password reset feature

---

## ✅ Launch Checklist

Before going live:

- [ ] All PDFs uploaded for current standard
- [ ] Test each PDF loads correctly
- [ ] Change `ADMIN_SECRET` to production password
- [ ] Set up Supabase production bucket
- [ ] Configure MongoDB production database
- [ ] Test admin login in production
- [ ] Document admin procedures
- [ ] Train content managers
- [ ] Set up monitoring/alerts
- [ ] Create admin backup account

---

## 🎓 Quick Reference

### URLs:
- Admin Login: `/admin/login`
- Dashboard: `/admin/dashboard`
- PDF Management: `/admin/pdfs`
- Users: `/admin/users`
- Analytics: `/admin/analytics`

### Credentials:
- Password: `ADMIN_SECRET` env variable
- Session: Stored in browser
- Logout: Click logout in sidebar

### Storage:
- Bucket: `textbooks` (Supabase)
- Path: `pdfs/{chapterId}/{file}.pdf`
- Max Size: 50MB per file

---

**Admin Dashboard Version: 1.0**  
**Last Updated: January 2025**  
**Status: ✅ Production Ready**
