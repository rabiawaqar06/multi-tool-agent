import { NextRequest, NextResponse } from 'next/server';
import { getDailySummary } from '@/lib/rescuetime';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const date = searchParams.get('date') || undefined;

    const summary = await getDailySummary(date);

    return NextResponse.json(summary);
  } catch (error) {
    console.error('Error fetching RescueTime daily summary:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to fetch daily summary' },
      { status: 500 }
    );
  }
}
