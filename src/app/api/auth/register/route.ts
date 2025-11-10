import { NextRequest, NextResponse } from 'next/server';
import { hash } from 'bcryptjs';
import { getDatabase, Collections } from '@/lib/db/mongodb';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, name, grade } = body;

    // Validation
    if (!email || !password || !name || !grade) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters' },
        { status: 400 }
      );
    }

    if (grade < 5 || grade > 10) {
      return NextResponse.json(
        { error: 'Grade must be between 5 and 10' },
        { status: 400 }
      );
    }

    const db = await getDatabase();

    // Check if user already exists
    const existingUser = await db.collection(Collections.USERS).findOne({ email });

    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await hash(password, 12);

    // Create user
    const result = await db.collection(Collections.USERS).insertOne({
      email,
      password: hashedPassword,
      name,
      grade,
      board: 'NCERT',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
      preferences: {
        learningMode: 'visual',
        language: 'en',
        notifications: true,
      },
      createdAt: new Date(),
      lastActive: new Date(),
    });

    return NextResponse.json(
      {
        success: true,
        message: 'User created successfully',
        userId: result.insertedId.toString(),
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Failed to create user', details: error.message },
      { status: 500 }
    );
  }
}
