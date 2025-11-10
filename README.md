# 🎓 AI Guru - Personalized AI Tutor PlatformThis is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).



An intelligent, personalized learning platform for Indian NCERT board students (Classes 5-10). Built with Next.js 14, TypeScript, MongoDB, and AI integrations.## Getting Started



## ✨ FeaturesFirst, run the development server:



- 🔐 **Complete Authentication System** - Email/Password & Google OAuth```bash

- 📚 **Subject & Chapter Management** - NCERT-aligned curriculumnpm run dev

- 💬 **AI Chat Assistant** - Context-aware chatbot using Google Gemini# or

- 🎥 **Video Explanations** - AI-generated educational videos  yarn dev

- 🎙️ **Audio Podcasts** - Two-person conversational learning# or

- 📇 **Smart Flashcards** - Spaced repetition algorithmpnpm dev

- 📝 **Interactive Quizzes** - MCQ-based assessments# or

- 📊 **Progress Tracking** - Detailed analytics and mastery levelsbun dev

- 🏆 **Gamification** - Badges, streaks, and achievements```

- 📱 **Responsive Design** - Works on all devices

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🛠️ Tech Stack

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS, Shadcn/ui

- **Backend**: MongoDB, Supabase, NextAuth.jsThis project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

- **AI**: Google Gemini API, Pinecone Vector DB

- **Deployment**: Vercel## Learn More



## 🚀 Quick StartTo learn more about Next.js, take a look at the following resources:



```bash- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.

# Install dependencies- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

npm install

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

# Set up environment variables

cp .env.local.template .env.local## Deploy on Vercel

# Edit .env.local with your credentials

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

# Run development server

npm run devCheck out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


# Visit http://localhost:3000
```

## 📦 Setup Guide

See full setup instructions in the [PROJECT_BLUEPRINT.md](../PROJECT_BLUEPRINT.md)

### Minimum Requirements
1. Node.js 18+
2. MongoDB (local or Atlas)
3. Google Gemini API key (free)

### Optional (for full features)
- Supabase account
- Google OAuth credentials
- Pinecone account

## 🎯 Current Status

✅ **Completed**:
- Authentication system (login/signup)
- Database connections (MongoDB + Supabase)
- AI integrations (Gemini API)
- UI components with Shadcn/ui
- Home page with landing design
- TypeScript types and utilities

🚧 **In Progress**:
- Dashboard page
- Subject listing
- Chapter learning page with PDF viewer
- Chat, Quiz, Flashcards tools
- Progress tracking

## 📝 Scripts

```bash
npm run dev      # Development server
npm run build    # Production build  
npm run start    # Production server
npm run lint     # Code linting
```

## 🐛 Troubleshooting

- **MongoDB errors**: Check MONGODB_URI in .env.local
- **NextAuth errors**: Ensure NEXTAUTH_SECRET is set
- **AI not working**: Verify GEMINI_API_KEY

## 📄 License

Educational project - Final Year Project 2025-26

Made with ❤️ for NCERT Students
