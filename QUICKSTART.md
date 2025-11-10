# 🚀 Quick Start Commands

## First Time Setup

```powershell
# Navigate to project
cd "C:\Users\DELL-PC\Desktop\Final Year Project 2025-26\ai-guru"

# Install dependencies (already done)
npm install

# Copy environment template
copy .env.local.template .env.local

# Edit .env.local with your credentials
notepad .env.local
```

## Required Environment Variables

Minimum to run:
```env
MONGODB_URI=mongodb://localhost:27017/aiguru
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=run_openssl_rand_base64_32
GEMINI_API_KEY=get_from_https://ai.google.dev
```

## Development

```powershell
# Start development server
npm run dev

# Server runs at http://localhost:3000
```

## Seed Database

Visit in browser:
```
http://localhost:3000/api/seed
```

Or use PowerShell:
```powershell
curl http://localhost:3000/api/seed
```

## Test Authentication

1. **Sign Up**: http://localhost:3000/signup
   - Name: Test User
   - Email: test@example.com
   - Grade: 10
   - Password: test123

2. **Login**: http://localhost:3000/login
   - Email: test@example.com
   - Password: test123

## Check Database

Install MongoDB Compass:
```
Connection String: mongodb://localhost:27017/aiguru
```

View collections:
- users
- subjects
- user_progress

## Build for Production

```powershell
npm run build
npm run start
```

## Deploy to Vercel

```powershell
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

## Troubleshooting

### Port 3000 in use
```powershell
# Kill process on port 3000
npx kill-port 3000
npm run dev
```

### Clear cache
```powershell
Remove-Item -Recurse -Force .next
npm run dev
```

### Reinstall dependencies
```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

## Free Service Sign-ups

1. **MongoDB Atlas**: https://mongodb.com/cloud/atlas
2. **Google Gemini**: https://ai.google.dev/
3. **Supabase**: https://supabase.com
4. **Vercel**: https://vercel.com
5. **Pinecone**: https://www.pinecone.io

## Useful Commands

```powershell
# Check Node version
node --version

# Check npm version
npm --version

# View package.json scripts
npm run

# Lint code
npm run lint

# Check for updates
npm outdated
```

## Project Structure

```
ai-guru/
├── src/
│   ├── app/              # Pages and routes
│   ├── components/       # React components  
│   ├── lib/             # Utilities
│   ├── types/           # TypeScript types
│   └── scripts/         # Helper scripts
├── public/              # Static files
├── .env.local           # Environment variables (DO NOT COMMIT)
└── package.json         # Dependencies
```

## Next Steps

1. ✅ Set up MongoDB and Gemini API
2. ✅ Test authentication flow
3. ⏳ Build dashboard page
4. ⏳ Implement subject listing
5. ⏳ Create chapter interface
6. ⏳ Add learning tools

## Resources

- [Setup Guide](./SETUP_GUIDE.md) - Detailed instructions
- [Build Summary](./BUILD_SUMMARY.md) - What's been built
- [Project Blueprint](../PROJECT_BLUEPRINT.md) - Full project plan
- [README](./README.md) - Quick overview

## Support

Check documentation files for detailed help:
- SETUP_GUIDE.md - Environment setup
- BUILD_SUMMARY.md - Current status
- PROJECT_BLUEPRINT.md - Feature specifications

---

**Status**: ✅ Ready to run
**Server**: http://localhost:3000
**Time to First Run**: 5 minutes (after env setup)
