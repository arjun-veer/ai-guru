import { NextResponse } from 'next/server';
import { seedDatabase } from '@/scripts/seed-database';

export async function GET() {
  try {
    // In production, you might want to protect this endpoint
    if (process.env.NODE_ENV === 'production') {
      return NextResponse.json(
        { error: 'Seeding is disabled in production' },
        { status: 403 }
      );
    }

    const result = await seedDatabase();

    return NextResponse.json(result, { status: 200 });
  } catch (error: any) {
    console.error('Seed API error:', error);
    return NextResponse.json(
      { error: 'Failed to seed database', details: error.message },
      { status: 500 }
    );
  }
}
