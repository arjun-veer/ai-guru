import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db/mongodb';
import { ObjectId } from 'mongodb';

// POST /api/annotations/notes - Save note
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text, note, chapterId } = body;
    const userEmail = request.headers.get('x-user-email') || 'demo@example.com';

    if (!text || !note || !chapterId) {
      return NextResponse.json(
        { error: 'Text, note, and chapter ID required' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const notesCol = db.collection('notes');

    const noteDoc = {
      text,
      note,
      chapterId,
      userEmail,
      timestamp: new Date(),
      createdAt: new Date(),
    };

    const result = await notesCol.insertOne(noteDoc);

    return NextResponse.json({
      note: { ...noteDoc, _id: result.insertedId },
      success: true,
    });
  } catch (error) {
    console.error('Error saving note:', error);
    return NextResponse.json({ error: 'Failed to save note' }, { status: 500 });
  }
}

// DELETE /api/annotations/notes - Delete note
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Note ID required' }, { status: 400 });
    }

    const db = await getDatabase();
    const notesCol = db.collection('notes');

    await notesCol.deleteOne({ _id: new ObjectId(id) });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting note:', error);
    return NextResponse.json({ error: 'Failed to delete note' }, { status: 500 });
  }
}
