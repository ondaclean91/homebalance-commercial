import { processInquirySave } from '../../lib/inquiryHandler';

export async function onRequestPost(context: { request: Request; env: any }) {
  try {
    const body = await context.request.json();
    const clientIp = context.request.headers.get('CF-Connecting-IP') || '';
    const result = await processInquirySave(body, { ...context.env, CLIENT_IP: clientIp });
    return new Response(JSON.stringify(result.body), {
      status: result.status,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ success: false, error: err.message || 'Invalid request' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
