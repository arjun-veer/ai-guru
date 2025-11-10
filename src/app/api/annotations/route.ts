import { NextRequest, NextResponse } from 'next/server';
import { getDatabase, Collections } from '@/lib/db/mongodb';
import { ObjectId } from 'mongodb';

// GET /api/annotations - Get user's annotations for a chapter
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const chapterId = searchParams.get('chapterId');
    const userEmail = request.headers.get('x-user-email') || 'demo@example.com';

    if (!chapterId) {
      return NextResponse.json({ error: 'Chapter ID required' }, { status: 400 });
    }

    const db = await getDatabase();
    
    // Get highlights
    const highlightsCol = db.collection('highlights');
    const highlights = await highlightsCol
      .find({ chapterId, userEmail })
      .sort({ timestamp: -1 })
      .toArray();

    // Get notes
    const notesCol = db.collection('notes');
    const notes = await notesCol
      .find({ chapterId, userEmail })
      .sort({ timestamp: -1 })
      .toArray();

    return NextResponse.json({
      highlights,
      notes,
      success: true,
    });
  } catch (error) {
    console.error('Error fetching annotations:', error);
    return NextResponse.json(
      { error: 'Failed to fetch annotations' },
      { status: 500 }
    );
  }
}
