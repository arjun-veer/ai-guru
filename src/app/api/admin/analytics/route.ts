import { NextRequest, NextResponse } from 'next/server';
import { getDatabase, Collections } from '@/lib/db/mongodb';

async function checkAdminAuth(request: NextRequest) {
  const adminToken = request.headers.get('x-admin-token');
  return adminToken === process.env.ADMIN_SECRET;
}

// GET /api/admin/analytics - Get platform analytics
export async function GET(request: NextRequest) {
  try {
    const isAdmin = await checkAdminAuth(request);
    if (!isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();

    // Get user statistics
    const usersCollection = db.collection(Collections.USERS);
    const totalUsers = await usersCollection.countDocuments();
    const activeUsers = await usersCollection.countDocuments({
      lastActive: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }, // Last 7 days
    });

    // Get content statistics
    const subjectsCollection = db.collection(Collections.SUBJECTS);
    const chaptersCollection = db.collection(Collections.CHAPTERS);
    const totalSubjects = await subjectsCollection.countDocuments();
    const totalChapters = await chaptersCollection.countDocuments();
    const chaptersWithPdf = await chaptersCollection.countDocuments({ pdfUrl: { $exists: true } });

    // Get progress statistics
    const progressCollection = db.collection(Collections.USER_PROGRESS);
    const totalProgress = await progressCollection.countDocuments();
    const completedChapters = await progressCollection.countDocuments({ completed: true });

    // Get quiz statistics
    const quizzesCollection = db.collection(Collections.QUIZZES);
    const totalQuizzes = await quizzesCollection.countDocuments();

    // Get recent user signups (last 30 days by day)
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const signupsByDay = await usersCollection
      .aggregate([
        {
          $match: {
            createdAt: { $gte: thirtyDaysAgo },
          },
        },
        {
          $group: {
            _id: {
              $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
            },
            count: { $sum: 1 },
          },
        },
        { $sort: { _id: 1 } },
      ])
      .toArray();

    // Get most active users
    const topUsers = await progressCollection
      .aggregate([
        {
          $group: {
            _id: '$userEmail',
            chaptersCompleted: { $sum: { $cond: ['$completed', 1, 0] } },
            totalTimeSpent: { $sum: '$timeSpent' },
          },
        },
        { $sort: { chaptersCompleted: -1 } },
        { $limit: 10 },
      ])
      .toArray();

    return NextResponse.json({
      users: {
        total: totalUsers,
        active: activeUsers,
        signupsByDay,
      },
      content: {
        subjects: totalSubjects,
        chapters: totalChapters,
        chaptersWithPdf,
        quizzes: totalQuizzes,
      },
      progress: {
        total: totalProgress,
        completed: completedChapters,
        completionRate: totalProgress > 0 ? (completedChapters / totalProgress) * 100 : 0,
      },
      topUsers,
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 });
  }
}
