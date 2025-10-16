import { NextRequest, NextResponse } from 'next/server';
import { generateStudyPlan } from '@/lib/gemini';

export async function POST(request: NextRequest) {
  try {
    console.log('Received study plan generation request');
    
    const { syllabusData, preferences } = await request.json();

    if (!syllabusData || !preferences) {
      console.error('Missing required data');
      return NextResponse.json({ error: 'Missing syllabus data or preferences' }, { status: 400 });
    }

    // Validate preferences
    if (!preferences.hoursPerDay || preferences.hoursPerDay <= 0) {
      console.error('Invalid hours per day');
      return NextResponse.json({ error: 'Invalid study hours per day' }, { status: 400 });
    }

    // Use real Gemini API to generate personalized study plan
    console.log('Generating study plan for:', syllabusData.courseName);
    const studyPlan = await generateStudyPlan(syllabusData, preferences);
    
    console.log('Study plan generated successfully');
    return NextResponse.json(studyPlan);
  } catch (error: any) {
    console.error('Error generating study plan:', error);
    
    let errorMessage = 'Failed to generate study plan';
    if (error.message) {
      errorMessage += `: ${error.message}`;
    }
    
    return NextResponse.json(
      { 
        error: errorMessage,
        details: error.message || 'Unknown error',
        hint: 'Please check your syllabus data and try again. Ensure GEMINI_API_KEY is set in .env.local'
      },
      { status: 500 }
    );
  }
}
