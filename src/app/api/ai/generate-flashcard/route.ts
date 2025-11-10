import { NextRequest, NextResponse } from 'next/server';
import { chatWithGemini, generateEducationalContent } from '@/lib/ai/gemini';

// POST /api/ai/generate-flashcard - Generate flashcard from selected text
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text, chapterId } = body;

    if (!text) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }

    // Generate flashcard using AI
    const prompt = `Create a flashcard from this text. Return JSON with "front" (question) and "back" (answer):

Text: ${text}

Generate a clear question and detailed answer for learning.`;

    const response = await chatWithGemini(prompt, '', []);
    
    // Parse response to extract flashcard
    let flashcard;
    try {
      // Try to extract JSON from response
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        flashcard = JSON.parse(jsonMatch[0]);
      } else {
        // Fallback: create flashcard from text
        flashcard = {
          front: `What does this mean: "${text.substring(0, 100)}..."?`,
          back: response,
        };
      }
    } catch {
      flashcard = {
        front: `Explain: "${text.substring(0, 80)}..."`,
        back: response,
      };
    }

    return NextResponse.json({
      flashcard: {
        ...flashcard,
        sourceText: text,
        chapterId,
        createdAt: new Date(),
      },
      success: true,
    });
  } catch (error) {
    console.error('Error generating flashcard:', error);
    return NextResponse.json(
      { error: 'Failed to generate flashcard' },
      { status: 500 }
    );
  }
}
