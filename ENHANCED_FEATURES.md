# 🚀 Enhanced Features - Next Level Learning Platform

## Overview
This document outlines the advanced "next level" features that elevate AI Guru from a basic learning platform to an intelligent, interactive educational experience.

---

## 🎯 Interactive PDF Text Selection

### Feature Description
Students can select any text within PDF textbooks and instantly generate personalized learning content using AI-powered tools.

### How It Works
1. **Text Selection**: User selects text by clicking and dragging in the PDF viewer
2. **Context Menu**: A dynamic menu appears with 10 intelligent actions
3. **AI Processing**: Selected text is sent to AI APIs for instant content generation
4. **Tool Integration**: Generated content automatically populates relevant learning tools

### Context Menu Actions

#### 1. **Ask AI** 💬
- Opens ChatTool with selected text as question context
- Pre-fills: "Explain this: '[selected text]'"
- Uses event-driven architecture for seamless integration
- Event: `openChatWithContext`

#### 2. **Explain Text** 📚
- Generates simple, student-friendly explanation
- Structured response with:
  - Simple explanation
  - Key concepts
  - Real-world examples
  - Why it's important
- API Endpoint: `POST /api/ai/explain`

#### 3. **Generate Flashcard** 🎴
- Creates instant flashcard from selected concept
- Front: Question/concept
- Back: Detailed explanation
- Auto-saves to FlashcardTool
- API Endpoint: `POST /api/ai/generate-flashcard`
- Event: `flashcardGenerated`

#### 4. **Generate Quiz** ❓
- Creates MCQ question from selected text
- 4 options with correct answer
- Includes detailed explanation
- Auto-adds to QuizTool
- API Endpoint: `POST /api/ai/generate-quiz`
- Event: `quizGenerated`

#### 5. **Highlight** ✨
- Saves text with color-coded highlighting
- Persistent storage in MongoDB
- Colors: Yellow, Green, Blue, Pink
- Visible across sessions
- API Endpoint: `POST /api/annotations/highlights`

#### 6. **Add Note** 📝
- Attach personal notes to selected text
- Rich text annotation support
- Searchable and organized by chapter
- API Endpoint: `POST /api/annotations/notes`

#### 7. **Read Aloud** 🔊
- Text-to-speech using browser SpeechSynthesis API
- Natural voice reading
- Speed and voice customization
- Works offline

#### 8. **Copy Text** 📋
- One-click copy to clipboard
- Uses modern Clipboard API
- Fallback for older browsers
- Toast notification on success

#### 9. **Search Google** 🔍
- Opens Google search in new tab
- Pre-fills selected text
- External knowledge exploration

#### 10. **Share** 📤
- Share selected text via Web Share API
- Mobile-friendly sharing
- Fallback: Copy to clipboard

---

## 🎤 Voice Input for Chat

### Feature Description
Hands-free interaction with AI assistant using voice commands.

### How It Works
1. **Click microphone icon** in ChatTool
2. **Speak naturally** - speech recognition converts to text
3. **Auto-fills input** with transcribed text
4. **Send or edit** before submitting

### Technical Details
- Uses Web Speech API (`webkitSpeechRecognition`)
- Supported browsers: Chrome, Edge
- Language: English (US)
- Real-time transcription
- Visual feedback when listening (red mic icon)

### Voice Commands Examples
- "Explain real numbers"
- "What are the key formulas in this chapter?"
- "Give me an example of rational numbers"

---

## 📝 Smart Annotations System

### Feature Description
Persistent highlighting and note-taking synchronized across devices.

### Components

#### Highlights
- **Color Options**: Yellow, Green, Blue, Pink
- **Auto-save**: Instantly saved to MongoDB
- **Visual Display**: Overlays on PDF text
- **Delete**: Remove unwanted highlights
- **Filter**: View by chapter or color

#### Notes
- **Text-based**: Add detailed notes to any selection
- **Timestamps**: Track when notes were created
- **Edit/Delete**: Full CRUD operations
- **Search**: Find notes by keyword
- **Export**: Download notes as PDF or Markdown

### Database Schema

#### Highlights Collection
```javascript
{
  _id: ObjectId,
  text: String,           // Selected text
  chapterId: String,      // Chapter reference
  userEmail: String,      // User identifier
  color: String,          // Highlight color
  timestamp: Date,        // Creation time
}
```

#### Notes Collection
```javascript
{
  _id: ObjectId,
  text: String,           // Selected text
  note: String,           // User's note content
  chapterId: String,      // Chapter reference
  userEmail: String,      // User identifier
  timestamp: Date,        // Creation time
}
```

---

## 🧠 AI Content Generation APIs

### 1. Generate Flashcard API
**Endpoint**: `POST /api/ai/generate-flashcard`

**Request Body**:
```json
{
  "text": "Selected text from PDF",
  "chapterId": "chapter-id-123"
}
```

**Response**:
```json
{
  "flashcard": {
    "front": "What is a rational number?",
    "back": "A rational number is a number that can be expressed as p/q where p and q are integers and q ≠ 0.",
    "sourceText": "Original selected text",
    "chapterId": "chapter-id-123",
    "createdAt": "2025-01-15T10:30:00Z"
  },
  "success": true
}
```

### 2. Generate Quiz API
**Endpoint**: `POST /api/ai/generate-quiz`

**Request Body**:
```json
{
  "text": "Selected text from PDF",
  "chapterId": "chapter-id-123"
}
```

**Response**:
```json
{
  "question": {
    "question": "Which of the following is a rational number?",
    "options": ["√2", "π", "3/4", "e"],
    "correctAnswer": 2,
    "explanation": "3/4 can be expressed as p/q form where p=3, q=4",
    "sourceText": "Original selected text"
  },
  "success": true
}
```

### 3. Explain Text API
**Endpoint**: `POST /api/ai/explain`

**Request Body**:
```json
{
  "text": "Selected text from PDF",
  "chapterId": "chapter-id-123"
}
```

**Response**:
```json
{
  "explanation": "Structured explanation with concepts, examples, and importance",
  "sourceText": "Original selected text",
  "success": true
}
```

---

## 🔗 Event-Driven Architecture

### Custom Events

#### 1. `openChatWithContext`
```javascript
window.dispatchEvent(new CustomEvent('openChatWithContext', {
  detail: { text: 'Selected text' }
}));
```
- Triggers ChatTool to open with pre-filled question
- Seamless cross-component communication

#### 2. `flashcardGenerated`
```javascript
window.dispatchEvent(new CustomEvent('flashcardGenerated', {
  detail: { flashcard: {...} }
}));
```
- Notifies FlashcardTool of new card
- Auto-adds to study deck

#### 3. `quizGenerated`
```javascript
window.dispatchEvent(new CustomEvent('quizGenerated', {
  detail: { question: {...} }
}));
```
- Adds question to QuizTool
- Updates question bank

#### 4. `showExplanation`
```javascript
window.dispatchEvent(new CustomEvent('showExplanation', {
  detail: { explanation: '...', sourceText: '...' }
}));
```
- Displays explanation in modal or panel

---

## 📊 Enhanced User Experience

### Visual Feedback
- **Loading States**: Spinners during AI processing
- **Toast Notifications**: Success/error messages
- **Smooth Animations**: Context menu fade-in/out
- **Hover Effects**: Interactive highlights

### Accessibility
- **Keyboard Shortcuts**: Navigate without mouse
- **Screen Reader Support**: ARIA labels
- **High Contrast**: Readable in all conditions
- **Focus Indicators**: Clear visual cues

### Performance Optimization
- **Debounced Selection**: Prevents excessive API calls
- **Cached Responses**: Faster repeat queries
- **Lazy Loading**: PDFs load progressively
- **Service Worker**: Offline capability (planned)

---

## 🎓 Educational Benefits

### For Students
1. **Active Learning**: Engage with content through selection
2. **Instant Clarification**: No waiting for teacher
3. **Personalized Study**: Generate custom flashcards and quizzes
4. **Better Retention**: Multiple learning modalities
5. **Self-Paced**: Learn at your own speed
6. **Annotations**: Build personal knowledge base

### For Teachers
1. **Track Engagement**: See which sections students highlight
2. **Identify Confusion**: Frequent explanation requests indicate difficulty
3. **Content Insights**: Popular questions reveal knowledge gaps
4. **Progress Monitoring**: Quiz generation usage shows practice levels

---

## 🔮 Future Enhancements

### Planned Features
1. **Smart Recommendations**: AI suggests related topics based on selections
2. **Collaborative Annotations**: Share highlights with classmates
3. **Voice Notes**: Record audio notes alongside text
4. **Concept Maps**: Auto-generate visual connections
5. **Practice Problems**: Generate exercises from selected formulas
6. **Video Snippets**: Link selections to relevant video timestamps
7. **Peer Learning**: See popular highlights from top students
8. **Offline Mode**: Full PWA with cached content
9. **Multi-language**: Support for regional languages
10. **Gamification**: Earn points for using learning tools

---

## 🛠️ Technical Stack

### Frontend
- **React**: Component-based UI
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **Lucide Icons**: Icon library
- **Web Speech API**: Voice input
- **Clipboard API**: Copy functionality

### Backend
- **Next.js 14**: Server-side rendering
- **API Routes**: RESTful endpoints
- **MongoDB**: Document storage
- **Supabase**: File hosting

### AI Integration
- **Google Gemini API**: Content generation
- **Pinecone**: Vector embeddings (planned for semantic search)
- **Custom Prompts**: Optimized for educational content

---

## 📖 Usage Guide

### For Students

#### Using PDF Text Selection
1. Open any chapter
2. Select text by clicking and dragging
3. Context menu appears automatically
4. Choose desired action (Ask AI, Flashcard, etc.)
5. View generated content in respective tool tabs

#### Using Voice Input
1. Navigate to Chat tool
2. Click microphone icon 🎤
3. Speak your question clearly
4. Review transcribed text
5. Click send or edit before sending

#### Managing Annotations
1. Select text and choose "Highlight" or "Add Note"
2. View all annotations in the annotations panel
3. Filter by color or chapter
4. Edit or delete annotations as needed
5. Export annotations for offline study

---

## 🐛 Troubleshooting

### PDF Text Selection Not Working
- **Check**: PDF must be text-based (not scanned image)
- **Solution**: Use OCR-processed PDFs

### Voice Input Not Available
- **Check**: Browser must be Chrome or Edge
- **Check**: Microphone permissions granted
- **Solution**: Use typed input as fallback

### Highlights Not Saving
- **Check**: User must be logged in
- **Check**: MongoDB connection active
- **Solution**: Check network tab for API errors

### AI Generation Slow
- **Reason**: Gemini API processing time
- **Mitigation**: Cached responses for common queries
- **Future**: Edge AI for instant responses

---

## 📝 API Reference

### Authentication
All annotation and AI APIs require user authentication via NextAuth session or email header.

**Header**:
```
x-user-email: user@example.com
```

### Error Handling
All APIs return consistent error format:
```json
{
  "error": "Error message",
  "success": false
}
```

### Rate Limiting
- Annotations: 100 requests/minute per user
- AI Generation: 20 requests/minute per user
- Text-to-speech: No server-side limits (browser API)

---

## 🎉 Summary

The enhanced features transform AI Guru into a truly intelligent learning platform where:
- **Every text selection** becomes a learning opportunity
- **AI assistance** is instant and contextual
- **Personalized content** is generated on-demand
- **Voice interaction** makes learning hands-free
- **Annotations** build a personal knowledge repository

These features make AI Guru not just a textbook viewer, but an **interactive learning companion** that adapts to each student's unique learning journey.

---

**Built with ❤️ for Indian NCERT students by AI Guru Team**
