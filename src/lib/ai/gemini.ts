import { GoogleGenerativeAI } from '@google/generative-ai';

if (!process.env.GEMINI_API_KEY) {
  console.warn('Warning: GEMINI_API_KEY not set. AI features will not work.');
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

// Initialize models
export const geminiPro = genAI.getGenerativeModel({ model: 'gemini-pro' });
export const geminiProVision = genAI.getGenerativeModel({ model: 'gemini-pro-vision' });

// Chat with context
export async function chatWithGemini(
  message: string,
  context?: string,
  history?: Array<{ role: string; content: string }>
) {
  try {
    const chat = geminiPro.startChat({
      history: history?.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }],
      })) || [],
    });

    const prompt = context
      ? `Context: ${context}\n\nUser question: ${message}`
      : message;

    const result = await chat.sendMessage(prompt);
    const response = await result.response;
    return response.text();
  } catch (error: any) {
    console.error('Gemini API error:', error);
    throw new Error(`Failed to get AI response: ${error.message}`);
  }
}

// Generate educational content
export async function generateEducationalContent(
  type: 'summary' | 'quiz' | 'flashcards' | 'explanation',
  chapterContent: string,
  options?: {
    difficulty?: 'easy' | 'medium' | 'hard';
    count?: number;
    grade?: number;
  }
) {
  try {
    let prompt = '';

    switch (type) {
      case 'summary':
        prompt = `Create a concise summary of the following educational content for grade ${options?.grade || 10} students. Include:
        - Key concepts (bullet points)
        - Important formulas/definitions
        - Main takeaways
        
        Content: ${chapterContent}`;
        break;

      case 'quiz':
        prompt = `Generate ${options?.count || 10} multiple-choice questions (MCQs) for grade ${options?.grade || 10} students based on the following content.
        Difficulty: ${options?.difficulty || 'medium'}
        
        For each question, provide:
        1. Question text
        2. Four options (A, B, C, D)
        3. Correct answer
        4. Brief explanation
        5. Related concept
        
        Return as JSON array with format: [{ "question": "", "options": [], "correctAnswer": 0, "explanation": "", "concept": "", "difficulty": "" }]
        
        Content: ${chapterContent}`;
        break;

      case 'flashcards':
        prompt = `Create ${options?.count || 20} flashcards for grade ${options?.grade || 10} students based on the following content.
        
        Each flashcard should have:
        1. A clear question or term
        2. A concise answer or definition
        3. Related concept
        4. Difficulty level
        
        Return as JSON array with format: [{ "question": "", "answer": "", "concept": "", "difficulty": "" }]
        
        Content: ${chapterContent}`;
        break;

      case 'explanation':
        prompt = `Explain the following educational content in a simple, engaging way for grade ${options?.grade || 10} students.
        Use:
        - Simple language
        - Real-world examples
        - Step-by-step breakdowns for complex topics
        
        Content: ${chapterContent}`;
        break;
    }

    const result = await geminiPro.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error: any) {
    console.error('Content generation error:', error);
    throw new Error(`Failed to generate ${type}: ${error.message}`);
  }
}

// Generate embeddings for RAG
export async function generateEmbedding(text: string): Promise<number[]> {
  try {
    const model = genAI.getGenerativeModel({ model: 'embedding-001' });
    const result = await model.embedContent(text);
    return result.embedding.values;
  } catch (error: any) {
    console.error('Embedding generation error:', error);
    throw new Error(`Failed to generate embedding: ${error.message}`);
  }
}

// Parse JSON from AI response (handles markdown code blocks)
export function parseAIJsonResponse(response: string): any {
  try {
    // Remove markdown code blocks if present
    let cleaned = response.trim();
    if (cleaned.startsWith('```json')) {
      cleaned = cleaned.replace(/```json\n?/g, '').replace(/```\n?/g, '');
    } else if (cleaned.startsWith('```')) {
      cleaned = cleaned.replace(/```\n?/g, '');
    }
    
    return JSON.parse(cleaned);
  } catch (error) {
    console.error('Failed to parse AI JSON response:', response);
    throw new Error('Invalid JSON response from AI');
  }
}
