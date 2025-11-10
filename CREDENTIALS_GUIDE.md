# 🔑 CREDENTIALS SETUP GUIDE

This guide will help you get all the API keys needed to run AI Guru.

---

## 🚀 QUICK START (5 minutes)

### Step 1: Create `.env.local` file

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Then fill in the values using the guides below.

---

## 📝 GET YOUR API KEYS

### 1. MongoDB Atlas (Required - FREE)

**What it's for**: Storing user data, subjects, chapters, progress

**Steps**:
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up with Google or email
3. Choose **FREE** M0 cluster
4. Click "Create" → Wait 3 minutes for cluster creation
5. Click "Connect" → "Connect your application"
6. Copy the connection string

**Your string looks like**:
```
mongodb+srv://username:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

**Replace `<password>`** with your actual password!

**Add to `.env.local`**:
```env
MONGODB_URI=mongodb+srv://username:yourpassword@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
MONGODB_DB_NAME=ai-guru
```

---

### 2. Google Gemini API (Required - FREE)

**What it's for**: AI chat assistant, generating quizzes, flashcards, summaries

**Steps**:
1. Go to: https://makersuite.google.com/app/apikey
2. Click "Get API Key" → "Create API key in new project"
3. Copy the API key (starts with `AIza...`)

**Free tier includes**:
- 60 requests per minute
- Perfect for development!

**Add to `.env.local`**:
```env
GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

---

### 3. NextAuth Secret (Required)

**What it's for**: Securing JWT tokens and sessions

**Steps**:

**Windows (PowerShell)**:
```powershell
# Generate random base64 string
$bytes = New-Object Byte[] 32
[Security.Cryptography.RNGCryptoServiceProvider]::Create().GetBytes($bytes)
[Convert]::ToBase64String($bytes)
```

**Mac/Linux**:
```bash
openssl rand -base64 32
```

**Or use this quick one** (development only):
```
your-super-secret-key-change-this-in-production-minimum-32-characters-long
```

**Add to `.env.local`**:
```env
NEXTAUTH_SECRET=your-generated-secret-here
NEXTAUTH_URL=http://localhost:3000
```

---

### 4. Supabase (Required - FREE)

**What it's for**: File storage for PDFs, images, avatars

**Steps**:
1. Go to: https://supabase.com/dashboard
2. Sign in with GitHub
3. Click "New Project"
4. Fill in:
   - Name: ai-guru
   - Database Password: (generate one)
   - Region: (choose closest)
5. Wait 2 minutes for setup
6. Go to Settings → API
7. Copy "Project URL" and "anon public" key

**Add to `.env.local`**:
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.xxxxxx...
```

---

### 5. Google OAuth (Optional but recommended)

**What it's for**: "Sign in with Google" button

**Steps**:
1. Go to: https://console.cloud.google.com/
2. Create new project or select existing
3. Enable "Google+ API":
   - Go to "APIs & Services" → "Library"
   - Search "Google+ API" → Enable
4. Create credentials:
   - Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client ID"
   - Application type: "Web application"
   - Name: "AI Guru"
   - Authorized redirect URIs:
     ```
     http://localhost:3000/api/auth/callback/google
     ```
5. Copy Client ID and Client Secret

**Add to `.env.local`**:
```env
GOOGLE_CLIENT_ID=xxxxx-xxxxxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xxxxxxxxxxxxxxxxxxxxx
```

---

### 6. Pinecone (Optional - for advanced RAG)

**What it's for**: Vector database for AI context retrieval

**Skip this for now** - The app works without it!

If you want it later:
1. Go to: https://www.pinecone.io/
2. Sign up → Create index
3. Copy API key

---

## ✅ VERIFICATION CHECKLIST

Your `.env.local` should look like this:

```env
# ✅ Required
MONGODB_URI=mongodb+srv://...
MONGODB_DB_NAME=ai-guru

# ✅ Required
GEMINI_API_KEY=AIzaSy...

# ✅ Required
NEXTAUTH_SECRET=your-secret-here
NEXTAUTH_URL=http://localhost:3000

# ✅ Required
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...

# ⭐ Optional (but recommended)
GOOGLE_CLIENT_ID=xxxxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xxxxx

# ⭐ Optional (advanced)
PINECONE_API_KEY=
PINECONE_ENVIRONMENT=
PINECONE_INDEX_NAME=
```

---

## 🧪 TEST YOUR SETUP

### Step 1: Start the server
```bash
npm run dev
```

### Step 2: Seed the database
Visit: http://localhost:3000/api/seed

You should see:
```json
{
  "success": true,
  "message": "Database seeded successfully"
}
```

### Step 3: Try signing up
1. Go to: http://localhost:3000/signup
2. Create an account with email/password
3. Login at: http://localhost:3000/login

### Step 4: Test AI Chat
1. Go to Subjects → Click any subject → Click any chapter
2. In the right panel, click "Chat" tab
3. Ask a question: "Explain this chapter"
4. You should get an AI response!

---

## 🐛 TROUBLESHOOTING

### Error: "Invalid MongoDB URI"
- ✅ Make sure you replaced `<password>` with your actual password
- ✅ Check for extra spaces in `.env.local`
- ✅ Ensure no quotes around the URI

### Error: "Gemini API key invalid"
- ✅ Key should start with `AIza`
- ✅ No spaces before/after the key
- ✅ Make sure you copied the entire key

### Error: "NextAuth session error"
- ✅ NEXTAUTH_SECRET must be at least 32 characters
- ✅ NEXTAUTH_URL should be exactly `http://localhost:3000`

### Google OAuth not working
- ✅ Make sure redirect URI in Google Console matches exactly:
  `http://localhost:3000/api/auth/callback/google`
- ✅ Google+ API must be enabled in Google Cloud Console

### Database seed fails
- ✅ Make sure MongoDB URI is correct
- ✅ Check MongoDB Atlas → Network Access → Add IP `0.0.0.0/0` (allow all)
- ✅ Restart the server: `Ctrl+C` then `npm run dev`

---

## 💡 PRO TIPS

1. **Keep `.env.local` secret!**
   - Never commit it to Git
   - Already in `.gitignore`

2. **Free tier limits**:
   - MongoDB: 512 MB storage (plenty for testing)
   - Gemini: 60 requests/min (enough for development)
   - Supabase: 500 MB storage, 2 GB bandwidth

3. **Production deployment**:
   - When deploying to Vercel, add all env variables in dashboard
   - Change NEXTAUTH_URL to your production domain

4. **Need help?**
   - MongoDB docs: https://docs.mongodb.com/
   - Gemini docs: https://ai.google.dev/docs
   - NextAuth docs: https://next-auth.js.org/

---

## 🎉 YOU'RE READY!

Once all keys are added:

```bash
# Start the app
npm run dev

# Seed database
# Visit: http://localhost:3000/api/seed

# Start learning!
# Visit: http://localhost:3000
```

---

**⏱️ Total setup time: 5-10 minutes**

**💰 Total cost: $0 (all free tiers)**

**🚀 Next step: Start coding and learning!**
