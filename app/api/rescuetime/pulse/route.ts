import { NextRequest, NextResponse } from 'next/server';
import { getProductivityPulse } from '@/lib/rescuetime';

export async function GET(request: NextRequest) {
  try {
    const pulse = await getProductivityPulse();

    return NextResponse.json({ productivityPulse: pulse });
  } catch (error) {
    console.error('Error fetching productivity pulse:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to fetch productivity pulse' },
      { status: 500 }
    );
  }
}
