import { NextResponse } from 'next/server';
import { inquirySchema } from '@/lib/inquiry-schema';
import { saveInquiry } from '@/lib/db';
import { notifyInquiry } from '@/lib/notifications';
export const runtime = 'nodejs';
export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); }
  catch { return NextResponse.json({error:'Invalid request'}, {status:400}); }
  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({error:'Invalid inquiry'}, {status:400});
  try {
    const reference = await saveInquiry(parsed.data);
    await notifyInquiry(reference).catch(() => console.error('Inquiry notification failed'));
    return NextResponse.json({reference}, {status:201});
  } catch (error) {
    console.error('Inquiry persistence failed:', error);

    return NextResponse.json(
      {error:'Unable to save inquiry'},
      {status:503}
    );
  }
}
