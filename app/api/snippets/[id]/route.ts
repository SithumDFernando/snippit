import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUserId } from '@/lib/auth';
import { getServerSupabase } from '@/lib/supabase';

// GET /api/snippets/:id - Get a single snippet
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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
      .eq('id', params.id)
      .eq('user_id', userId)
      .single();

    if (error) {
      return NextResponse.json({ error: 'Snippet not found' }, { status: 404 });
    }

    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}

// PATCH /api/snippets/:id - Update a snippet
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userId = await getCurrentUserId();
    const body = await request.json();
    const { title, code, language, custom_language, tags } = body;

    const supabase = getServerSupabase();

    // 1. Verify ownership
    const { data: existingSnippet, error: checkError } = await supabase
      .from('snippets')
      .select('id')
      .eq('id', params.id)
      .eq('user_id', userId)
      .single();

    if (checkError || !existingSnippet) {
      return NextResponse.json({ error: 'Snippet not found' }, { status: 404 });
    }

    // 2. Update snippet fields
    const { error: updateError } = await supabase
      .from('snippets')
      .update({
        title,
        code,
        language,
        custom_language,
        updated_at: new Date().toISOString(),
      })
      .eq('id', params.id);

    if (updateError) {
      return NextResponse.json({ error: updateError.message }, { status: 500 });
    }

    // 3. Update Tags
    if (tags && Array.isArray(tags)) {
      // Remove existing tag links
      await supabase
        .from('snippet_tags')
        .delete()
        .eq('snippet_id', params.id);

      if (tags.length > 0) {
        const tagIds: string[] = [];

        for (const tagName of tags) {
          // Find existing tag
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
            const { data: newTag } = await supabase
              .from('tags')
              .insert([{ user_id: userId, name: tagName }])
              .select('id')
              .single();

            if (newTag) {
              tagIds.push(newTag.id);
            }
          }
        }

        // Link new tags
        if (tagIds.length > 0) {
          const newLinks = tagIds.map((tagId) => ({
            snippet_id: params.id,
            tag_id: tagId,
          }));

          await supabase.from('snippet_tags').insert(newLinks);
        }
      }
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}

// DELETE /api/snippets/:id - Delete a snippet
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userId = await getCurrentUserId();
    const supabase = getServerSupabase();

    // Verify ownership and delete
    const { error } = await supabase
      .from('snippets')
      .delete()
      .eq('id', params.id)
      .eq('user_id', userId);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}