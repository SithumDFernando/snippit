import { NextResponse } from 'next/server';
import { currentUser } from '@clerk/nextjs/server';
import { getServerSupabase } from '@/lib/supabase';

export async function POST() {
  try {
    const user = await currentUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const supabase = getServerSupabase();
    
    // Construct user data
    const userData = {
      user_id: user.id,
      name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username || 'Unknown',
      email: user.emailAddresses[0]?.emailAddress || null,
      // You can add github/apple ID logic here if available in user.externalAccounts
      // For now, basic sync
      updated_at: new Date().toISOString()
    };

    // Upsert user into Supabase
    // Note: 'users' table needs to exist as per previous schema update
    const { error } = await supabase
      .from('users')
      .upsert(userData, { onConflict: 'user_id' });

    if (error) {
      console.error('Error syncing user:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Sync API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
