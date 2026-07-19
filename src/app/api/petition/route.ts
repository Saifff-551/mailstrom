import { NextRequest, NextResponse } from 'next/server';
import { addSignature, Signature } from '@/utils/db';

export async function POST(req: NextRequest) {
  try {
    const { first_name, last_name, email, state, college, reason, confirmed } = await req.json();
    
    if (!first_name || !last_name || !email || !state || !confirmed) {
      return NextResponse.json({ error: 'Missing required petition fields' }, { status: 400 });
    }
    
    const signature: Signature = {
      first_name,
      last_name,
      email,
      state,
      college,
      reason
    };
    
    const saved = await addSignature(signature);
    return NextResponse.json(saved, { status: 201 });
  } catch (error: any) {
    console.error('Error in POST /api/petition:', error);
    if (error.code === '23505') { // Supabase unique constraint
      return NextResponse.json({ error: 'This email has already signed the petition.' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
