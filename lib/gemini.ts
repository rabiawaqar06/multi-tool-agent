import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GEMINI_API_KEY || '';

if (!apiKey) {
  throw new Error('GEMINI_API_KEY is not configured in environment variables');
}

const genAI = new GoogleGenerativeAI(apiKey);

export async function analyzeSyllabusImage(base64Image: string) {
  try {
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-1.5-flash',
      generationConfig: {
        temperature: 0.4,
        topK: 32,
        topP: 1,
        maxOutputTokens: 4096,
      },
    });

    const prompt = `You are an expert academic advisor analyzing a course syllabus image. Your task is to extract ALL important information with high accuracy.

INSTRUCTIONS:
1. Carefully read the entire syllabus
2. Extract course information, exam dates, assignment deadlines, topics, and weightage
3. Convert all dates to YYYY-MM-DD format
4. If a date shows only month/day, assume current or next year
5. Extract percentage weightage for each assessment
6. List all topics/chapters mentioned
7. Include reading materials if present

Return ONLY a valid JSON object (no markdown, no explanation, no code blocks) in this EXACT format:

{
  "courseName": "Full course name from syllabus",
  "courseCode": "Course code (e.g., CS101, MATH201)",
  "exams": [
    {
      "name": "Exam name (e.g., Midterm, Final, Quiz 1)",
      "date": "YYYY-MM-DD",
      "time": "Time if mentioned, empty string if not",
      "location": "Location if mentioned, empty string if not",
      "weightage": 25,
      "topics": ["Topic 1", "Topic 2"]
    }
  ],
  "assignments": [
    {
      "name": "Assignment name",
      "dueDate": "YYYY-MM-DD",
      "weightage": 10,
      "description": "Brief description if available"
    }
  ],
  "readings": ["Reading 1", "Reading 2"]
}

IMPORTANT: Return ONLY the JSON object, nothing else.`;

    // Determine mime type from base64 string
    let mimeType = 'image/jpeg';
    if (base64Image.includes('data:image/png')) {
      mimeType = 'image/png';
    } else if (base64Image.includes('data:image/jpg')) {
      mimeType = 'image/jpeg';
    } else if (base64Image.includes('data:image/webp')) {
      mimeType = 'image/webp';
    }

    const imagePart = {
      inlineData: {
        data: base64Image.split(',')[1] || base64Image,
        mimeType: mimeType,
      },
    };

    console.log('Sending request to Gemini API...');
    const result = await model.generateContent([prompt, imagePart]);
    const response = await result.response;
    const text = response.text();
    
    console.log('Gemini response received:', text.substring(0, 200));

    // Try to extract JSON from response
    // Remove markdown code blocks if present
    let cleanedText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    
    // Find JSON object
    const jsonMatch = cleanedText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsedData = JSON.parse(jsonMatch[0]);
      console.log('Successfully parsed syllabus data');
      return parsedData;
    }
    
    console.error('Failed to extract JSON from response:', text);
    throw new Error('Could not extract valid JSON from Gemini response');
  } catch (error) {
    console.error('Error in analyzeSyllabusImage:', error);
    throw error;
  }
}

export async function generateStudyPlan(syllabusData: any, preferences: any) {
  try {
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-1.5-flash',
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 8192,
      },
    });

    const today = new Date().toISOString().split('T')[0];
    const examsInfo = syllabusData.exams?.map((e: any) => 
      `${e.name} on ${e.date} (${e.weightage}% - Topics: ${e.topics?.join(', ') || 'Not specified'})`
    ).join('\n') || 'No exams specified';
    
    const assignmentsInfo = syllabusData.assignments?.map((a: any) => 
      `${a.name} due ${a.dueDate} (${a.weightage}%)`
    ).join('\n') || 'No assignments specified';

    const prompt = `You are an expert academic advisor and study planner. Create an INTELLIGENT, PERSONALIZED, and HIGHLY EFFECTIVE study plan.

COURSE INFORMATION:
Course: ${syllabusData.courseName || 'Course'} (${syllabusData.courseCode || 'N/A'})

EXAMS:
${examsInfo}

ASSIGNMENTS:
${assignmentsInfo}

READINGS:
${syllabusData.readings?.join(', ') || 'None specified'}

STUDENT PREFERENCES:
- Available study hours per day: ${preferences.hoursPerDay} hours
- Preferred study times: ${preferences.preferredTimes?.join(', ') || 'Flexible'}
- Days off per week: ${preferences.daysOff?.join(', ') || 'None'}
- Today's date: ${today}

YOUR TASK:
Create a day-by-day study plan from TODAY until all exams are complete. Apply advanced learning science principles:

1. **SPACED REPETITION**: Review each topic multiple times with increasing intervals
2. **INTERLEAVING**: Mix different topics to enhance learning
3. **ACTIVE RECALL**: Include practice problems, flashcards, and self-testing
4. **PROGRESSIVE INTENSITY**: Gradually increase study hours as exams approach
5. **STRATEGIC REST**: Include light study days and complete rest before major exams
6. **ASSIGNMENT PRIORITIZATION**: Ensure assignments are completed before deadlines with buffer time
7. **EXAM PREPARATION**: Allocate extra time for high-weightage assessments
8. **REALISTIC PACING**: Don't overload any single day; maintain sustainable study habits

FOR EACH DAY, CREATE SPECIFIC STUDY GOALS:
- Break down topics into manageable chunks (30-90 minute sessions)
- Specify concrete tasks (e.g., "Complete Chapter 5 practice problems", "Create flashcards for key concepts")
- Assign appropriate priority based on deadline proximity and weightage
- Suggest effective study methods (active recall, practice problems, summarization, teaching concepts)
- Distribute ${preferences.hoursPerDay} hours across multiple topics when beneficial

QUALITY STANDARDS:
✓ Be specific (not "Study Chapter 1" but "Read Chapter 1 section 1.1-1.3, solve problems 1-10")
✓ Be realistic (don't schedule 8 hours on one topic)
✓ Be strategic (prioritize high-weightage and urgent items)
✓ Be comprehensive (cover all exam topics multiple times)
✓ Be adaptive (lighter days when needed, intense days before deadlines)

Return ONLY a valid JSON object (no markdown, no code blocks) in this EXACT format:

{
  "studyPlan": [
    {
      "date": "YYYY-MM-DD",
      "goals": [
        {
          "id": "unique-id-string",
          "topic": "Specific topic or chapter name",
          "duration": 1.5,
          "priority": "high",
          "method": "Detailed study method (e.g., 'Active recall - Create flashcards and quiz yourself')",
          "completed": false
        }
      ]
    }
  ],
  "summary": {
    "totalStudyHours": 0,
    "topicsToReview": 0,
    "estimatedReadiness": "Percentage or description of exam preparedness"
  }
}

IMPORTANT: 
- Generate at least 14-21 days of study plan (or until final exam date)
- Each day should have 1-4 goals totaling approximately ${preferences.hoursPerDay} hours
- Make each goal specific and actionable
- Return ONLY the JSON object, nothing else`;

    console.log('Generating study plan with Gemini...');
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    console.log('Study plan response received:', text.substring(0, 200));

    // Clean up response
    let cleanedText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    
    const jsonMatch = cleanedText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsedPlan = JSON.parse(jsonMatch[0]);
      console.log('Successfully generated study plan with', parsedPlan.studyPlan?.length, 'days');
      return parsedPlan;
    }
    
    console.error('Failed to extract JSON from study plan response:', text);
    throw new Error('Could not extract valid JSON from study plan response');
  } catch (error) {
    console.error('Error in generateStudyPlan:', error);
    throw error;
  }
}
