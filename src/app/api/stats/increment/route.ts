import { NextRequest, NextResponse } from 'next/server';
import { incrementStat } from '@/utils/db';

export async function POST(req: NextRequest) {
  try {
    const { key } = await req.json();
    if (!key || !['emails_prepared', 'campaign_shares', 'daily_visitors', 'countries_reached'].includes(key)) {
      return NextResponse.json({ error: 'Invalid or missing stat key' }, { status: 400 });
    }
    const newValue = await incrementStat(key);
    return NextResponse.json({ key, value: newValue });
  } catch (error) {
    console.error('Error in POST /api/stats/increment:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
