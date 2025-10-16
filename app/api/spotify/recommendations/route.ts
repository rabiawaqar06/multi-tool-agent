import { NextRequest, NextResponse } from 'next/server';
import { getRecommendations } from '@/lib/spotify';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const genres = searchParams.get('genres')?.split(',') || ['study', 'chill', 'ambient'];
    const limit = parseInt(searchParams.get('limit') || '10');

    const recommendations = await getRecommendations(genres, limit);

    return NextResponse.json({ recommendations });
  } catch (error) {
    console.error('Error getting recommendations:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to get recommendations' },
      { status: 500 }
    );
  }
}
