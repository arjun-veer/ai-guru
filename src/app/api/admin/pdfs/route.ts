import { NextRequest, NextResponse } from 'next/server';
import { getDatabase, Collections } from '@/lib/db/mongodb';
import { ObjectId } from 'mongodb';

// Check admin authentication
async function checkAdminAuth(request: NextRequest) {
  const adminToken = request.headers.get('x-admin-token');
  return adminToken === process.env.ADMIN_SECRET;
}

// GET /api/admin/pdfs - Get all PDFs
export async function GET(request: NextRequest) {
  try {
    const isAdmin = await checkAdminAuth(request);
    if (!isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const subjectId = searchParams.get('subjectId');
    const standard = searchParams.get('standard');

    const db = await getDatabase();
    const chaptersCollection = db.collection(Collections.CHAPTERS);

    const query: any = {};
    if (subjectId) query.subjectId = new ObjectId(subjectId);
    if (standard) query.standard = parseInt(standard);

    const chapters = await chaptersCollection.find(query).toArray();

    return NextResponse.json({ chapters });
  } catch (error) {
    console.error('Error fetching PDFs:', error);
    return NextResponse.json({ error: 'Failed to fetch PDFs' }, { status: 500 });
  }
}

// POST /api/admin/pdfs - Upload PDF metadata
export async function POST(request: NextRequest) {
  try {
    const isAdmin = await checkAdminAuth(request);
    if (!isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { chapterId, pdfUrl, pdfSize, pageCount } = body;

    if (!chapterId || !pdfUrl) {
      return NextResponse.json(
        { error: 'Chapter ID and PDF URL are required' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const chaptersCollection = db.collection(Collections.CHAPTERS);

    const result = await chaptersCollection.updateOne(
      { _id: new ObjectId(chapterId) },
      {
        $set: {
          pdfUrl,
          pdfSize,
          pageCount,
          pdfUploadedAt: new Date(),
          updatedAt: new Date(),
        },
      }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: 'Chapter not found' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: 'PDF uploaded successfully',
    });
  } catch (error) {
    console.error('Error uploading PDF:', error);
    return NextResponse.json({ error: 'Failed to upload PDF' }, { status: 500 });
  }
}

// DELETE /api/admin/pdfs - Delete PDF
export async function DELETE(request: NextRequest) {
  try {
    const isAdmin = await checkAdminAuth(request);
    if (!isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const chapterId = searchParams.get('chapterId');

    if (!chapterId) {
      return NextResponse.json({ error: 'Chapter ID is required' }, { status: 400 });
    }

    const db = await getDatabase();
    const chaptersCollection = db.collection(Collections.CHAPTERS);

    const result = await chaptersCollection.updateOne(
      { _id: new ObjectId(chapterId) },
      {
        $unset: { pdfUrl: '', pdfSize: '', pageCount: '', pdfUploadedAt: '' },
        $set: { updatedAt: new Date() },
      }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: 'Chapter not found' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: 'PDF deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting PDF:', error);
    return NextResponse.json({ error: 'Failed to delete PDF' }, { status: 500 });
  }
}
