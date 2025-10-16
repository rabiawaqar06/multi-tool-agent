// RescueTime API Client for Scholarly
// Track productivity and log study sessions

const RESCUETIME_API_BASE = 'https://www.rescuetime.com/anapi';

interface ProductivityData {
  date: string;
  productiveTime: number;
  neutralTime: number;
  distractingTime: number;
  totalTime: number;
  productivityPulse: number;
}

interface StudySession {
  date: string;
  duration: number; // in minutes
  activity: string;
  category: string;
}

/**
 * Get daily productivity summary from RescueTime
 */
export async function getDailySummary(date?: string): Promise<ProductivityData> {
  const apiKey = process.env.RESCUETIME_API_KEY;

  if (!apiKey) {
    throw new Error('RescueTime API key not configured. Add RESCUETIME_API_KEY to .env.local');
  }

  const targetDate = date || new Date().toISOString().split('T')[0];

  const params = new URLSearchParams({
    key: apiKey,
    perspective: 'interval',
    restrict_kind: 'productivity',
    restrict_begin: targetDate,
    restrict_end: targetDate,
    format: 'json',
  });

  const response = await fetch(`${RESCUETIME_API_BASE}/data?${params}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch RescueTime data: ${response.statusText}`);
  }

  const data = await response.json();

  // Process the data
  let productiveTime = 0;
  let neutralTime = 0;
  let distractingTime = 0;

  data.rows?.forEach((row: any[]) => {
    const timeSpent = row[1]; // Time in seconds
    const productivity = row[3]; // Productivity rating (-2 to 2)

    if (productivity === 2) productiveTime += timeSpent;
    else if (productivity === 0) neutralTime += timeSpent;
    else if (productivity === -2) distractingTime += timeSpent;
  });

  const totalTime = productiveTime + neutralTime + distractingTime;
  const productivityPulse = totalTime > 0 
    ? Math.round((productiveTime / totalTime) * 100) 
    : 0;

  return {
    date: targetDate,
    productiveTime: Math.round(productiveTime / 60), // Convert to minutes
    neutralTime: Math.round(neutralTime / 60),
    distractingTime: Math.round(distractingTime / 60),
    totalTime: Math.round(totalTime / 60),
    productivityPulse,
  };
}

/**
 * Get productivity pulse score (0-100)
 */
export async function getProductivityPulse(): Promise<number> {
  const apiKey = process.env.RESCUETIME_API_KEY;

  if (!apiKey) {
    throw new Error('RescueTime API key not configured');
  }

  const response = await fetch(
    `${RESCUETIME_API_BASE}/daily_summary_feed?key=${apiKey}&format=json`
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch productivity pulse: ${response.statusText}`);
  }

  const data = await response.json();

  return data[0]?.productivity_pulse || 0;
}

/**
 * Log a study session to RescueTime (via offline time)
 * Note: RescueTime doesn't have a direct API to log activities,
 * but we can track it locally and compare with RescueTime data
 */
export async function logStudySession(session: StudySession): Promise<void> {
  // Store session locally - RescueTime will track app usage automatically
  // This is more for our app's internal tracking
  console.log('Study session logged:', session);
  
  // You could save this to a database or local storage
  // and compare it with RescueTime data later
}

/**
 * Get weekly productivity summary
 */
export async function getWeeklySummary(): Promise<ProductivityData[]> {
  const apiKey = process.env.RESCUETIME_API_KEY;

  if (!apiKey) {
    throw new Error('RescueTime API key not configured');
  }

  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(endDate.getDate() - 7);

  const params = new URLSearchParams({
    key: apiKey,
    perspective: 'interval',
    restrict_kind: 'productivity',
    restrict_begin: startDate.toISOString().split('T')[0],
    restrict_end: endDate.toISOString().split('T')[0],
    resolution_time: 'day',
    format: 'json',
  });

  const response = await fetch(`${RESCUETIME_API_BASE}/data?${params}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch weekly summary: ${response.statusText}`);
  }

  const data = await response.json();

  // Group by date
  const dailyData: { [key: string]: ProductivityData } = {};

  data.rows?.forEach((row: any[]) => {
    const date = row[0].split('T')[0];
    const timeSpent = row[1];
    const productivity = row[3];

    if (!dailyData[date]) {
      dailyData[date] = {
        date,
        productiveTime: 0,
        neutralTime: 0,
        distractingTime: 0,
        totalTime: 0,
        productivityPulse: 0,
      };
    }

    if (productivity === 2) dailyData[date].productiveTime += timeSpent / 60;
    else if (productivity === 0) dailyData[date].neutralTime += timeSpent / 60;
    else if (productivity === -2) dailyData[date].distractingTime += timeSpent / 60;

    dailyData[date].totalTime += timeSpent / 60;
  });

  // Calculate productivity pulse for each day
  Object.values(dailyData).forEach((day) => {
    if (day.totalTime > 0) {
      day.productivityPulse = Math.round((day.productiveTime / day.totalTime) * 100);
    }
  });

  return Object.values(dailyData);
}

/**
 * Get top categories for study tracking
 */
export async function getTopCategories(limit: number = 5) {
  const apiKey = process.env.RESCUETIME_API_KEY;

  if (!apiKey) {
    throw new Error('RescueTime API key not configured');
  }

  const params = new URLSearchParams({
    key: apiKey,
    perspective: 'rank',
    restrict_kind: 'category',
    format: 'json',
  });

  const response = await fetch(`${RESCUETIME_API_BASE}/data?${params}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch top categories: ${response.statusText}`);
  }

  const data = await response.json();

  return data.rows?.slice(0, limit).map((row: any[]) => ({
    category: row[3],
    timeSpent: Math.round(row[1] / 60), // Convert to minutes
    productivity: row[4],
  })) || [];
}

/**
 * Format time in minutes to readable string
 */
export function formatTimeSpent(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = Math.round(minutes % 60);

  if (hours > 0) {
    return `${hours}h ${mins}m`;
  }
  return `${mins}m`;
}
