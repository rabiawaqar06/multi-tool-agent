import { NextRequest, NextResponse } from 'next/server';
import { getWeeklySummary } from '@/lib/rescuetime';

export async function GET(request: NextRequest) {
  try {
    const summary = await getWeeklySummary();

    return NextResponse.json({ data: summary });
  } catch (error) {
    console.error('Error fetching RescueTime weekly summary:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to fetch weekly summary' },
      { status: 500 }
    );
  }
}
