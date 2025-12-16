import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUserId } from '@/lib/auth';
import { getServerSupabase } from '@/lib/supabase';

// POST /api/feedback - Submit feedback/rating
export async function POST(request: NextRequest) {
  try {
    const userId = await getCurrentUserId();
    const body = await request.json();
    const { rating, comment } = body;

    if (!rating || rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: 'Rating must be between 1 and 5' },
        { status: 400 }
      );
    }

    const supabase = getServerSupabase();

    // Check if user already submitted feedback today
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const { data: todaysFeedback } = await supabase
      .from('app_feedback')
      .select('id')
      .eq('user_id', userId)
      .gte('created_at', today.toISOString());

    if (todaysFeedback && todaysFeedback.length >= 3) {
      return NextResponse.json(
        { error: 'You can only submit 3 feedbacks per day' },
        { status: 429 }
      );
    }

    // Insert new feedback
    const { data, error } = await supabase
      .from('app_feedback')
      .insert([
        {
          user_id: userId,
          rating,
          comment: comment || null,
        },
      ])
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Calculate remaining attempts
    const currentCount = todaysFeedback ? todaysFeedback.length : 0;
    const remainingAttempts = 3 - (currentCount + 1);

    return NextResponse.json({ ...data, remainingAttempts }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}