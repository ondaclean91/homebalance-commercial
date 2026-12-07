import { NextRequest, NextResponse } from 'next/server';
import { processInquirySave } from '@/lib/inquiryHandler';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const env = { DASHBOARD_WEBHOOK_URL: process.env.DASHBOARD_WEBHOOK_URL, CLIENT_IP: req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '' };
    const result = await processInquirySave(body, env);
    return NextResponse.json(result.body, { status: result.status });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message || 'Invalid request' }, { status: 400 });
  }
}
