import { NextRequest, NextResponse } from 'next/server';
import { chatWithGemini } from '@/lib/ai/gemini';
import { searchRelevantContext } from '@/lib/ai/pinecone';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, chapterId, history } = body;

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    // Get relevant context from vector database (if configured)
    let context = '';
    try {
      if (chapterId && process.env.PINECONE_API_KEY) {
        const relevantDocs = await searchRelevantContext(message, chapterId);
        context = relevantDocs
          .map((doc) => doc.text)
          .join('\n\n');
      }
    } catch (error) {
      console.warn('Context search failed, continuing without context:', error);
    }

    // Get AI response
    const response = await chatWithGemini(message, context, history);

    return NextResponse.json({
      response,
      success: true,
    });
  } catch (error) {
    console.error('Error in chat API:', error);
    return NextResponse.json(
      { error: 'Failed to get AI response' },
      { status: 500 }
    );
  }
}
