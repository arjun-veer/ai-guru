import { NextRequest, NextResponse } from 'next/server';
import { getDatabase, Collections } from '@/lib/db/mongodb';
import { ObjectId } from 'mongodb';

// GET /api/progress - Get user progress
export async function GET(request: NextRequest) {
  try {
    // TODO: Add authentication check when NextAuth is properly configured
    const userEmail = request.headers.get('x-user-email');
    if (!userEmail) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const progressCollection = db.collection(Collections.USER_PROGRESS);

    const progress = await progressCollection
      .find({ userEmail })
      .toArray();

    return NextResponse.json({ progress });
  } catch (error) {
    console.error('Error fetching progress:', error);
    return NextResponse.json(
      { error: 'Failed to fetch progress' },
      { status: 500 }
    );
  }
}

// POST /api/progress - Update chapter progress
export async function POST(request: NextRequest) {
  try {
    // TODO: Add authentication check when NextAuth is properly configured
    const userEmail = request.headers.get('x-user-email');
    if (!userEmail) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { chapterId, progress, timeSpent, completed } = body;

    if (!chapterId || progress === undefined) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const progressCollection = db.collection(Collections.USER_PROGRESS);

    // Update or create progress record
    const result = await progressCollection.updateOne(
      {
        userEmail,
        chapterId: new ObjectId(chapterId),
      },
      {
        $set: {
          progress,
          completed: completed || false,
          lastAccessed: new Date(),
          updatedAt: new Date(),
        },
        $inc: {
          timeSpent: timeSpent || 0,
        },
        $setOnInsert: {
          createdAt: new Date(),
        },
      },
      { upsert: true }
    );

    return NextResponse.json({
      success: true,
      message: 'Progress updated successfully',
      result,
    });
  } catch (error) {
    console.error('Error updating progress:', error);
    return NextResponse.json(
      { error: 'Failed to update progress' },
      { status: 500 }
    );
  }
}
