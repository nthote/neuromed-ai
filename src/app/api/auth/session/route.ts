import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, user: null });
    }

    // Verify user still exists
    const user = await db.user.findUnique({
      where: { id: session.userId },
      select: { id: true, name: true, email: true, image: true },
    });

    if (!user) {
      return NextResponse.json({ success: false, user: null });
    }

    return NextResponse.json({
      success: true,
      user,
    });
  } catch (error) {
    console.error('Session error:', error);
    return NextResponse.json({ success: false, user: null });
  }
}
