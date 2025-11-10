import { NextRequest, NextResponse } from 'next/server';
import { chatWithGemini } from '@/lib/ai/gemini';

// POST /api/ai/explain - Explain selected text in simple terms
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text, chapterId } = body;

    if (!text) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }

    const prompt = `Explain this text in simple, easy-to-understand language suitable for a student:

"${text}"

Provide:
1. Simple explanation
2. Key concepts
3. Real-world example if applicable
4. Why it's important

Keep it concise and educational.`;

    const explanation = await chatWithGemini(prompt, '', []);

    return NextResponse.json({
      explanation,
      sourceText: text,
      success: true,
    });
  } catch (error) {
    console.error('Error generating explanation:', error);
    return NextResponse.json(
      { error: 'Failed to generate explanation' },
      { status: 500 }
    );
  }
}
