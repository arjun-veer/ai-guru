import { NextRequest, NextResponse } from 'next/server';
import { getDatabase, Collections } from '@/lib/db/mongodb';

// Middleware to check admin authentication
async function checkAdminAuth(request: NextRequest) {
  // TODO: Implement proper admin authentication check
  const adminToken = request.headers.get('x-admin-token');
  
  // For now, check if admin token is present
  // In production, verify JWT or session
  if (!adminToken || adminToken !== process.env.ADMIN_SECRET) {
    return false;
  }
  
  return true;
}

// GET /api/admin/users - Get all users with pagination
export async function GET(request: NextRequest) {
  try {
    const isAdmin = await checkAdminAuth(request);
    if (!isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const search = searchParams.get('search') || '';

    const db = await getDatabase();
    const usersCollection = db.collection(Collections.USERS);

    // Build search query
    const query = search
      ? {
          $or: [
            { name: { $regex: search, $options: 'i' } },
            { email: { $regex: search, $options: 'i' } },
          ],
        }
      : {};

    // Get total count
    const total = await usersCollection.countDocuments(query);

    // Get paginated users
    const users = await usersCollection
      .find(query)
      .project({ password: 0 }) // Exclude password field
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .toArray();

    return NextResponse.json({
      users,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 });
  }
}
