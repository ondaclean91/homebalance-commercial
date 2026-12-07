export interface InquiryPayload {
  customerName: string;
  phone: string;
  sido: string;
  sigungu: string;
  serviceType: 'regular' | 'one_time';
  spaceType: 'office' | 'store' | 'hospital' | 'academy' | 'etc';
  cleaningFrequency?: '주 1~3회' | '주 5~7회' | '월 2회';
  additionalRequests?: string;
  privacyAgreed: boolean;
}

// In-memory rate limiting map fallback (phone -> timestamp)
const submissionRateLimitMap = new Map<string, number>();
const RATE_LIMIT_WINDOW_MS = 30000; // 30 seconds

export function formatPhoneNumber(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 3) {
    return digits;
  } else if (digits.length <= 7) {
    return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  } else if (digits.length <= 10) {
    if (digits.startsWith('02')) {
      return `${digits.slice(0, 2)}-${digits.slice(2, 5)}-${digits.slice(5)}`;
    }
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  } else {
    if (digits.startsWith('02')) {
      return `${digits.slice(0, 2)}-${digits.slice(2, 6)}-${digits.slice(6, 10)}`;
    }
    return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7, 11)}`;
  }
}

export function validateInquiry(data: any): string | null {
  if (!data || typeof data !== 'object') {
    return '잘못된 요청 형식입니다.';
  }

  // customerName
  if (!data.customerName || typeof data.customerName !== 'string' || data.customerName.trim() === '') {
    return '고객사명(이름)을 입력해주세요.';
  }
  if (data.customerName.trim().length > 100) {
    return '고객사명은 100자 이내로 입력해주세요.';
  }

  // phone
  if (!data.phone || typeof data.phone !== 'string' || !/^[0-9\-\+\s()]{9,30}$/.test(data.phone.trim())) {
    return '올바른 연락처 형식을 입력해주세요.';
  }

  // sido & sigungu
  if (!data.sido || typeof data.sido !== 'string' || data.sido.trim() === '' ||
      !data.sigungu || typeof data.sigungu !== 'string' || data.sigungu.trim() === '') {
    return '지역(시/도 및 시/군/구)을 선택해주세요.';
  }
  if (data.sido.length > 50 || data.sigungu.length > 50) {
    return '유효하지 않은 지역 정보입니다.';
  }

  // serviceType
  if (!['regular', 'one_time'].includes(data.serviceType)) {
    return '유효한 서비스 종류를 선택해주세요.';
  }

  // spaceType
  if (!['office', 'store', 'hospital', 'academy', 'etc'].includes(data.spaceType)) {
    return '유효한 공간 형태를 선택해주세요.';
  }

  // cleaningFrequency
  if (data.serviceType === 'regular') {
    if (!['주 1~3회', '주 5~7회', '월 2회'].includes(data.cleaningFrequency)) {
      return '정기청소 투입 횟수를 선택해주세요.';
    }
  } else {
    if (data.cleaningFrequency) {
      return '일회성 대청소는 투입 횟수를 선택할 수 없습니다.';
    }
  }

  // additionalRequests
  if (data.additionalRequests !== undefined && data.additionalRequests !== null) {
    if (typeof data.additionalRequests !== 'string') {
      return '기타 요청사항 형식이 올바르지 않습니다.';
    }
    if (data.additionalRequests.length > 500) {
      return '기타 요청사항은 500자 이내로 입력해주세요.';
    }
  }

  // privacyAgreed
  if (data.privacyAgreed !== true) {
    return '개인정보 수집 및 이용에 동의해주세요.';
  }

  return null;
}

export function checkRateLimit(phone: string): boolean {
  const normalizedPhone = phone.replace(/[^0-9]/g, '');
  const now = Date.now();
  const lastTime = submissionRateLimitMap.get(normalizedPhone);

  if (lastTime && now - lastTime < RATE_LIMIT_WINDOW_MS) {
    return false;
  }

  submissionRateLimitMap.set(normalizedPhone, now);

  if (submissionRateLimitMap.size > 1000) {
    for (const [key, timestamp] of submissionRateLimitMap.entries()) {
      if (now - timestamp > RATE_LIMIT_WINDOW_MS * 2) {
        submissionRateLimitMap.delete(key);
      }
    }
  }

  return true;
}

async function hashKey(str: string): Promise<string> {
  const msgBuffer = new TextEncoder().encode(str);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function processInquirySave(data: any, env: { INQUIRIES_KV?: any; KV?: any; DASHBOARD_WEBHOOK_URL?: string; CLIENT_IP?: string }) {
  const validationError = validateInquiry(data);
  if (validationError) {
    return { status: 400, body: { success: false, error: validationError } };
  }

  // Distributed / Server-side deduplication without exposing raw PII (hashed key with 30s window)
  const normalizedPhone = data.phone.replace(/[^0-9]/g, '');
  const timeWindow = Math.floor(Date.now() / 30000); // 30-second window
  const rawKey = `inquiry_${normalizedPhone}_${timeWindow}`;
  const hashedDeduupKey = await hashKey(rawKey);

  const kvStore = env.INQUIRIES_KV || env.KV;
  if (kvStore && typeof kvStore.get === 'function' && typeof kvStore.put === 'function') {
    try {
      const existing = await kvStore.get(hashedDeduupKey);
      if (existing) {
        return { status: 429, body: { success: false, error: '동일한 연락처로 짧은 시간 내에 중복 접수된 문의가 있습니다. 잠시 후 다시 시도해주세요.' } };
      }
      await kvStore.put(hashedDeduupKey, '1', { expirationTtl: 60 });
    } catch (kvErr) {
      console.error('KV deduplication warning:', kvErr);
      if (!checkRateLimit(data.phone)) {
        return { status: 429, body: { success: false, error: '잠시 후 다시 시도해주세요. (동일 번호 중복 접수 방지)' } };
      }
    }
  } else {
    if (!checkRateLimit(data.phone)) {
      return { status: 429, body: { success: false, error: '잠시 후 다시 시도해주세요. (동일 번호 중복 접수 방지)' } };
    }
  }

  const SPACE: Record<string, string> = { office: '사무실', store: '상가', hospital: '병원', academy: '학원', etc: '기타' };
  const saved = await sendToDashboard(env, env.CLIENT_IP || '', [
    { label: '이름', value: String(data.customerName || '').trim() },
    { label: '연락처', value: String(data.phone || '').trim() },
    { label: '지역', value: `${String(data.sido || '').trim()} ${String(data.sigungu || '').trim()}`.trim() },
    { label: '서비스', value: data.serviceType === 'regular' ? '정기청소' : '일회성 청소' },
    { label: '공간', value: SPACE[data.spaceType] || String(data.spaceType || '') },
    { label: '빈도', value: String(data.cleaningFrequency || '') },
    { label: '요청사항', value: String(data.additionalRequests || '').trim() },
  ]);
  if (!saved.ok) {
    return { status: 500, body: { success: false, error: '접수 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.' } };
  }
  return { status: 200, body: { success: true, id: saved.id ? String(saved.id) : `inq-${Date.now()}` } };
}

// ── 문의 저장: 문의 통합 대시보드(Railway)로 전송 ──
// 고객 문의는 대시보드 한 곳에만 저장됩니다. (파이어베이스 사용 안 함)
const DASHBOARD_URL_DEFAULT = 'https://talktalk-inbox-production.up.railway.app/webhook/lead/hb-biz/mcvx6p1ztCNdkZ5a';

async function sendToDashboard(env: any, clientIp: string, fields: { label: string; value: string }[]): Promise<{ ok: boolean; id?: number | null; duplicate?: boolean }> {
  const url = env?.DASHBOARD_WEBHOOK_URL || DASHBOARD_URL_DEFAULT;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Customer-IP': clientIp || '' },
      body: JSON.stringify({ form: '홈페이지 견적(네이버 광고)', page: 'https://홈밸런스.kr', fields: fields.filter(f => f.value) }),
      signal: controller.signal,
    });
    const body = (await res.json().catch(() => ({}))) as any;
    if (!res.ok || !body.ok) {
      console.error('Dashboard save failed:', res.status, body?.reason || '');
      return { ok: false };
    }
    return { ok: true, id: body.id ?? null, duplicate: !!body.duplicate };
  } catch (e: any) {
    console.error('Dashboard save exception:', e?.message || e);
    return { ok: false };
  } finally {
    clearTimeout(timer);
  }
}
