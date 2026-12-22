import { NextResponse } from 'next/server';
import { z } from 'zod';
import { saveContactMessage } from '@/lib/contact-messages';
export const runtime = 'nodejs';
const schema = z.object({
  name: z.string().trim().min(2).max(250),
  phone: z.string().trim().min(7).max(40),
  type: z.enum(['inquiry','complaint','suggestion','project','other']),
  message: z.string().trim().min(5).max(5000)
});
export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); }
  catch { return NextResponse.json({error:'Invalid message'}, {status:400}); }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({error:'Invalid message'}, {status:400});
  try {
    await saveContactMessage(parsed.data);
    return NextResponse.json({received:true}, {status:201});
  } catch {
    return NextResponse.json({error:'Unable to save message'}, {status:503});
  }
}
