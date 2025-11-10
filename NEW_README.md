# 🎓 AI GURU - Complete Learning Management System

> **AI-powered educational platform for Indian NCERT students (Grades 5-10) with full Admin Dashboard**

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-7.0-green)](https://www.mongodb.com/)

---

## 📖 Overview

**AI Guru** is a comprehensive learning platform with **dual interfaces**:
- **Student Portal** - Personalized AI learning with 7 learning modalities
- **Admin Dashboard** - Complete content and user management system

---

## ✨ Key Features

### For Students:
- 🤖 **AI Chat Assistant** - Context-aware explanations
- 📝 **Interactive Quizzes** - MCQ with instant feedback
- 🃏 **Smart Flashcards** - Spaced repetition learning
- 📚 **AI Summaries** - Auto-generated chapter notes
- 📊 **Progress Tracking** - Detailed analytics
- 🏆 **Achievements** - Badges and gamification
- 🌳 **Visual Chapter Trees** - Dependency visualization

### For Admins:
- 📄 **PDF Management** - Upload textbook PDFs for each chapter
- 👥 **User Management** - View and manage all users
- 📈 **Analytics Dashboard** - Platform-wide statistics
- 🔍 **Search & Filter** - Find users and content quickly
- 📊 **Activity Monitoring** - Track user engagement
- 🎯 **Content Organization** - By subject and standard (5-10)

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (free)
- Google Gemini API key (free)
- Supabase account (free)

### Installation

```bash
# Install dependencies (already done if you cloned)
npm install

# Setup environment variables
cp .env.example .env.local
# Edit .env.local with your credentials

# Start development server
npm run dev

# Seed database (visit in browser)
http://localhost:3000/api/seed
```

### Admin Setup (NEW!)

```bash
# Add to .env.local:
ADMIN_SECRET=your_secure_admin_password

# Create Supabase storage bucket named "textbooks"

# Access admin panel:
http://localhost:3000/admin/login
```

---

## 📋 Complete Documentation

### Setup Guides:
- **[🔑 CREDENTIALS_GUIDE.md](./CREDENTIALS_GUIDE.md)** - Get API keys (5 mins)
- **[📝 PROJECT_COMPLETE.md](./PROJECT_COMPLETE.md)** - Full feature overview
- **[⚡ QUICKSTART.md](./QUICKSTART.md)** - Quick setup

### Admin Guides (NEW!):
- **[🔐 ADMIN_GUIDE.md](./ADMIN_GUIDE.md)** - Complete admin documentation (500+ lines)
- **[📦 ADMIN_BUILD_SUMMARY.md](./ADMIN_BUILD_SUMMARY.md)** - What's in the admin dashboard

### Technical:
- **[🏗️ PROJECT_BLUEPRINT.md](./PROJECT_BLUEPRINT.md)** - Architecture details
- **[📚 SETUP_GUIDE.md](./SETUP_GUIDE.md)** - Detailed setup

---

## 🛠️ Tech Stack

### Frontend
- Next.js 14 with App Router
- TypeScript for type safety
- Tailwind CSS + Shadcn/ui
- React Flow (chapter trees)
- Lucide Icons

### Backend
- Next.js API Routes
- MongoDB (user data, progress)
- Supabase (file storage)
- NextAuth.js (authentication)

### AI & ML
- Google Gemini API
- Pinecone Vector DB (optional)

---

## 🎯 Main Features

### Student Portal

**Learning Interface:**
- Split-screen design (PDF + Tools)
- 7 learning modalities
- Real-time AI chat
- Progress tracking
- Achievement system

**Dashboard:**
- Personal statistics
- Recent subjects
- Recommendations
- Study streaks

### Admin Dashboard (NEW!)

**PDF Management:**
- Upload textbooks for each chapter
- Organize by standard (5-10) and subject
- Track upload status
- View/delete PDFs
- Direct Supabase integration

**User Management:**
- View all registered users
- Search by name/email
- Monitor activity
- Track registrations

**Analytics:**
- User growth charts
- Content metrics
- Completion rates
- Top users leaderboard

---

## 📁 Project Structure

```
ai-guru/
├── src/
│   ├── app/
│   │   ├── (auth)/              # Student login/signup
│   │   ├── (dashboard)/         # Student dashboard
│   │   ├── admin/               # ✨ Admin dashboard (NEW!)
│   │   │   ├── login/
│   │   │   ├── dashboard/
│   │   │   ├── pdfs/           # PDF management
│   │   │   ├── users/
│   │   │   └── analytics/
│   │   └── api/
│   │       ├── auth/
│   │       ├── admin/           # ✨ Admin APIs (NEW!)
│   │       ├── progress/
│   │       └── chat/
│   ├── components/
│   │   ├── learning-tools/     # 7 learning tools
│   │   ├── layout/
│   │   └── ui/                  # Shadcn components
│   └── lib/
│       ├── db/                  # MongoDB, Supabase
│       ├── ai/                  # Gemini, Pinecone
│       └── auth/                # NextAuth config
└── Documentation/               # 7 guide files
```

---

## 🔧 Environment Variables

Required in `.env.local`:

```env
# Database
MONGODB_URI=your_mongodb_uri
MONGODB_DB_NAME=ai-guru

# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key

# Authentication
NEXTAUTH_SECRET=your_secret_32_chars
NEXTAUTH_URL=http://localhost:3000

# Admin Dashboard (NEW!)
ADMIN_SECRET=your_admin_password

# Google OAuth (Optional)
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret

# AI Services
GEMINI_API_KEY=your_gemini_key

# Optional
PINECONE_API_KEY=your_pinecone_key
```

See **[CREDENTIALS_GUIDE.md](./CREDENTIALS_GUIDE.md)** for detailed instructions.

---

## 📦 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

---

## 🗄️ Database Collections

**Student Data:**
- users, subjects, chapters
- user_progress, achievements
- chat_history, flashcards, quizzes

**Admin Features:**
- Chapters include: `pdfUrl`, `pdfSize`, `pdfUploadedAt`
- Direct PDF management via APIs

---

## 🎨 Screenshots

### Student Portal
- Landing page with hero section
- Dashboard with stats
- Chapter learning interface (PDF + 7 tools)
- Progress tracking

### Admin Dashboard
- Login page
- Statistics dashboard
- PDF management (upload/view/delete)
- User management with search
- Analytics with charts

---

## 🚀 Deployment

### Deploy to Vercel

```bash
# Push to GitHub
git push origin main

# Connect to Vercel
# Add environment variables
# Deploy!
```

### Environment Setup for Production
1. Update `NEXTAUTH_URL` to your domain
2. Change `ADMIN_SECRET` to strong password
3. Configure OAuth redirect URIs
4. Set up production databases

---

## 📊 Platform Statistics

**Student Features:**
- 11 pages
- 7 learning tools
- 25+ components
- 5 API routes

**Admin Features (NEW!):**
- 5 admin pages
- 4 admin API routes
- PDF upload system
- User management
- Analytics dashboard

**Total:**
- 60+ files
- 6,000+ lines of code
- 592 npm packages
- 7 documentation files

---

## 🎯 Use Cases

### For Students:
1. Learn NCERT chapters interactively
2. Practice with AI-powered tools
3. Track progress and achievements
4. Study with multiple modalities

### For Teachers/Admins:
1. Upload textbook PDFs
2. Monitor student progress
3. Manage content
4. Analyze platform usage
5. Support students

### For Content Managers:
1. Organize PDFs by standard
2. Track upload progress
3. Update content easily
4. Maintain quality

---

## 🔐 Security Features

✅ Password-protected admin access  
✅ JWT-based student authentication  
✅ Protected API routes  
✅ Secure file uploads  
✅ Environment variable protection  
✅ Session management  

---

## 🎓 Educational Purpose

Built as a Final Year Project demonstrating:
- Full-stack development (Next.js 14)
- AI integration in education
- Content management systems
- User analytics
- Database design
- Modern UI/UX
- Admin dashboard development

---

## 📈 Roadmap

### Current Version (1.0):
- ✅ Student portal complete
- ✅ Admin dashboard complete
- ✅ PDF management system
- ✅ Analytics dashboard
- ✅ User management

### Future (2.0):
- [ ] Mobile app
- [ ] Bulk PDF upload
- [ ] Content versioning
- [ ] Video conferencing
- [ ] Parent dashboard
- [ ] Teacher portal
- [ ] Regional languages

---

## 💡 Pro Tips

**For Students:**
- Complete prerequisites before advanced chapters
- Use all 7 learning tools for best results
- Check achievements regularly
- Maintain study streaks

**For Admins:**
- Upload PDFs in chapter order
- Compress PDFs before uploading (<50MB)
- Monitor analytics weekly
- Test PDFs after upload
- Keep local backups

---

## 🐛 Troubleshooting

### Student Issues:
- Can't login → Check credentials in .env.local
- PDFs not loading → Check Supabase bucket exists
- AI not responding → Verify GEMINI_API_KEY

### Admin Issues:
- Can't access admin → Check ADMIN_SECRET
- Upload fails → Verify Supabase bucket is public
- No analytics data → Seed database first

See full troubleshooting in **[ADMIN_GUIDE.md](./ADMIN_GUIDE.md)**

---

## 📞 Support

**Documentation:**
- Student features → PROJECT_COMPLETE.md
- Admin features → ADMIN_GUIDE.md
- Setup help → CREDENTIALS_GUIDE.md
- Quick start → QUICKSTART.md

**Need Help?**
- Check documentation files
- Review error messages
- Verify environment variables
- Test API endpoints

---

## 🎉 Status

✅ **Project Status: COMPLETE & PRODUCTION-READY!**

**Student Portal:**
- All features implemented
- 7 learning tools working
- Progress tracking active
- Achievements system live

**Admin Dashboard:**
- PDF management operational
- User management functional
- Analytics dashboard ready
- Security implemented

---

## 🔗 Quick Access

### Student Portal:
- Home: `http://localhost:3000`
- Login: `http://localhost:3000/login`
- Dashboard: `http://localhost:3000/dashboard`

### Admin Panel:
- Login: `http://localhost:3000/admin/login`
- Dashboard: `http://localhost:3000/admin/dashboard`
- PDFs: `http://localhost:3000/admin/pdfs`
- Users: `http://localhost:3000/admin/users`

---

**Built with ❤️ for education in India**

**Version: 1.0 - Complete with Admin Dashboard**  
**Last Updated: January 2025**  
**License: MIT**

---

## ⭐ Star This Project!

If you find this helpful, please star the repository!
