import { NextRequest, NextResponse } from 'next/server';
import { chatWithGemini } from '@/lib/ai/gemini';

// POST /api/ai/generate-quiz - Generate quiz question from selected text
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text, chapterId } = body;

    if (!text) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }

    const prompt = `Create a multiple-choice question from this text. Return JSON with:
{
  "question": "the question",
  "options": ["option1", "option2", "option3", "option4"],
  "correctAnswer": 0-3 (index),
  "explanation": "why the answer is correct"
}

Text: ${text}

Make it educational and clear.`;

    const response = await chatWithGemini(prompt, '', []);
    
    let question;
    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        question = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('No JSON in response');
      }
    } catch {
      // Fallback question
      question = {
        question: `What is the main concept in: "${text.substring(0, 80)}..."?`,
        options: [
          'Option A (AI will generate better options when configured)',
          'Option B',
          'Option C',
          'Option D',
        ],
        correctAnswer: 0,
        explanation: response,
      };
    }

    return NextResponse.json({
      question: {
        ...question,
        sourceText: text,
        chapterId,
        createdAt: new Date(),
      },
      success: true,
    });
  } catch (error) {
    console.error('Error generating quiz:', error);
    return NextResponse.json(
      { error: 'Failed to generate quiz question' },
      { status: 500 }
    );
  }
}
