import { NextRequest, NextResponse } from 'next/server';
import { searchPlaylists } from '@/lib/spotify';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('q');
    const limit = parseInt(searchParams.get('limit') || '20');

    if (!query) {
      return NextResponse.json(
        { error: 'Search query is required' },
        { status: 400 }
      );
    }

    const playlists = await searchPlaylists(query, limit);

    return NextResponse.json({ playlists });
  } catch (error) {
    console.error('Error searching playlists:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to search playlists' },
      { status: 500 }
    );
  }
}
