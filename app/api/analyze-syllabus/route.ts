import { NextRequest, NextResponse } from 'next/server';
import { analyzeSyllabusImage } from '@/lib/gemini';

export async function POST(request: NextRequest) {
  try {
    console.log('Received syllabus analysis request');
    
    const { image } = await request.json();

    if (!image) {
      console.error('No image provided in request');
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    // Validate image format
    if (!image.startsWith('data:image/')) {
      console.error('Invalid image format');
      return NextResponse.json({ error: 'Invalid image format. Must be a base64 data URL.' }, { status: 400 });
    }

    // Use the real Gemini API to analyze the syllabus
    console.log('Starting Gemini AI analysis...');
    const syllabusData = await analyzeSyllabusImage(image);
    
    console.log('Analysis successful:', syllabusData);
    return NextResponse.json(syllabusData);
  } catch (error: any) {
    console.error('Error analyzing syllabus:', error);
    
    // Provide more specific error messages
    let errorMessage = 'Failed to analyze syllabus';
    if (error.message) {
      errorMessage += `: ${error.message}`;
    }
    
    return NextResponse.json(
      { 
        error: errorMessage,
        details: error.message || 'Unknown error',
        hint: 'Please ensure the image is clear and contains course information. Check that your GEMINI_API_KEY is set in .env.local'
      },
      { status: 500 }
    );
  }
}