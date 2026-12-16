import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

/** Handles Supabase email-verification / magic-link redirects. */
export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get('code');
  const supabase = await createClient();
  if (code && supabase) await supabase.auth.exchangeCodeForSession(code);
  return NextResponse.redirect(new URL('/dashboard', req.url));
}
