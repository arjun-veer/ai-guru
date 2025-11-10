import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db/mongodb';
import { ObjectId } from 'mongodb';

// POST /api/annotations/highlights - Save highlight
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text, chapterId, color } = body;
    const userEmail = request.headers.get('x-user-email') || 'demo@example.com';

    if (!text || !chapterId) {
      return NextResponse.json(
        { error: 'Text and chapter ID required' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const highlightsCol = db.collection('highlights');

    const highlight = {
      text,
      chapterId,
      userEmail,
      color: color || 'yellow',
      timestamp: new Date(),
      createdAt: new Date(),
    };

    const result = await highlightsCol.insertOne(highlight);

    return NextResponse.json({
      highlight: { ...highlight, _id: result.insertedId },
      success: true,
    });
  } catch (error) {
    console.error('Error saving highlight:', error);
    return NextResponse.json(
      { error: 'Failed to save highlight' },
      { status: 500 }
    );
  }
}

// DELETE /api/annotations/highlights - Delete highlight
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Highlight ID required' }, { status: 400 });
    }

    const db = await getDatabase();
    const highlightsCol = db.collection('highlights');

    await highlightsCol.deleteOne({ _id: new ObjectId(id) });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting highlight:', error);
    return NextResponse.json(
      { error: 'Failed to delete highlight' },
      { status: 500 }
    );
  }
}
