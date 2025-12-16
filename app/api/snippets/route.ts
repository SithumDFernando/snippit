import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUserId } from '@/lib/auth';
import { getServerSupabase } from '@/lib/supabase';

// GET /api/snippets - List all snippets for current user
export async function GET() {
  try {
    const userId = await getCurrentUserId();
    const supabase = getServerSupabase();

    const { data, error } = await supabase
      .from('snippets')
      .select(`
        *,
        snippet_tags (
          tag:tags (
            id,
            name
          )
        )
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}

// POST /api/snippets - Create a new snippet
export async function POST(request: NextRequest) {
  try {
    const userId = await getCurrentUserId();
    const body = await request.json();
    const { title, code, language, custom_language, tags } = body;

    if (!title || !code || !language) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const supabase = getServerSupabase();

    // 1. Create the snippet
    const { data: snippet, error: snippetError } = await supabase
      .from('snippets')
      .insert([
        {
          user_id: userId,
          title,
          code,
          language,
          custom_language,
        },
      ])
      .select()
      .single();

    if (snippetError) {
      return NextResponse.json({ error: snippetError.message }, { status: 500 });
    }

    // 2. Handle Tags
    if (tags && Array.isArray(tags) && tags.length > 0) {
      const tagIds: string[] = [];

      for (const tagName of tags) {
        // Try to find existing tag
        const { data: existingTag } = await supabase
          .from('tags')
          .select('id')
          .eq('user_id', userId)
          .eq('name', tagName)
          .single();

        if (existingTag) {
          tagIds.push(existingTag.id);
        } else {
          // Create new tag
          const { data: newTag, error: tagError } = await supabase
            .from('tags')
            .insert([{ user_id: userId, name: tagName }])
            .select('id')
            .single();

          if (!tagError && newTag) {
            tagIds.push(newTag.id);
          }
        }
      }

      // Link tags to snippet
      if (tagIds.length > 0) {
        const snippetTags = tagIds.map((tagId) => ({
          snippet_id: snippet.id,
          tag_id: tagId,
        }));

        await supabase.from('snippet_tags').insert(snippetTags);
      }
    }

    return NextResponse.json(snippet, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}