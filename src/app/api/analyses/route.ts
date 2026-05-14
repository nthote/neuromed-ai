import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { db } from '@/lib/db';

// GET - Fetch user's analysis history
export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const analyses = await db.analysis.findMany({
      where: { userId: session.userId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });

    const formatted = analyses.map(a => ({
      id: a.id,
      type: a.type,
      date: a.createdAt.toISOString(),
      summary: a.summary,
      result: JSON.parse(a.result),
      patientInfo: a.patientInfo ? JSON.parse(a.patientInfo) : undefined,
      imageType: a.imageType,
    }));

    return NextResponse.json({ success: true, analyses: formatted });
  } catch (error) {
    console.error('Fetch analyses error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch history' }, { status: 500 });
  }
}

// POST - Save a new analysis
export async function POST(request: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { type, summary, result, patientInfo, imageType } = body;

    if (!type || !summary || !result) {
      return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 });
    }

    const analysis = await db.analysis.create({
      data: {
        userId: session.userId,
        type,
        summary,
        result: JSON.stringify(result),
        patientInfo: patientInfo ? JSON.stringify(patientInfo) : null,
        imageType: imageType || null,
      },
    });

    return NextResponse.json({
      success: true,
      analysis: {
        id: analysis.id,
        type: analysis.type,
        date: analysis.createdAt.toISOString(),
        summary: analysis.summary,
      },
    });
  } catch (error) {
    console.error('Save analysis error:', error);
    return NextResponse.json({ success: false, error: 'Failed to save analysis' }, { status: 500 });
  }
}

// DELETE - Clear all user's analysis history
export async function DELETE() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    await db.analysis.deleteMany({
      where: { userId: session.userId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Clear analyses error:', error);
    return NextResponse.json({ success: false, error: 'Failed to clear history' }, { status: 500 });
  }
}
