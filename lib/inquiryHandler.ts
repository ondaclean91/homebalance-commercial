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

function generateFirestoreId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let autoId = '';
  const randomValues = new Uint8Array(20);
  crypto.getRandomValues(randomValues);
  for (let i = 0; i < 20; i++) {
    autoId += chars[randomValues[i] % chars.length];
  }
  return autoId;
}

async function getAccessToken(clientEmail: string, privateKey: string): Promise<string> {
  const header = { alg: 'RS256', typ: 'JWT' };
  const now = Math.floor(Date.now() / 1000);
  const claimSet = {
    iss: clientEmail,
    scope: 'https://www.googleapis.com/auth/datastore',
    aud: 'https://oauth2.googleapis.com/token',
    exp: now + 3600,
    iat: now,
  };

  const encodedHeader = btoa(JSON.stringify(header)).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
  const encodedClaimSet = btoa(JSON.stringify(claimSet)).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
  const signatureInput = `${encodedHeader}.${encodedClaimSet}`;

  let pemContents = privateKey.trim();
  const pemHeader = '-----BEGIN PRIVATE KEY-----';
  const pemFooter = '-----END PRIVATE KEY-----';
  if (pemContents.startsWith(pemHeader)) {
    pemContents = pemContents.substring(pemHeader.length);
  }
  if (pemContents.endsWith(pemFooter)) {
    pemContents = pemContents.substring(0, pemContents.length - pemFooter.length);
  }
  const binaryDerString = atob(pemContents.replace(/\s/g, ''));
  const binaryDer = new Uint8Array(binaryDerString.length);
  for (let i = 0; i < binaryDerString.length; i++) {
    binaryDer[i] = binaryDerString.charCodeAt(i);
  }

  const key = await crypto.subtle.importKey(
    'pkcs8',
    binaryDer.buffer,
    {
      name: 'RSASSA-PKCS1-v1_5',
      hash: { name: 'SHA-256' },
    },
    false,
    ['sign']
  );

  const signature = await crypto.subtle.sign(
    'RSASSA-PKCS1-v1_5',
    key,
    new TextEncoder().encode(signatureInput)
  );

  const encodedSignature = btoa(String.fromCharCode(...new Uint8Array(signature)))
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');

  const jwt = `${signatureInput}.${encodedSignature}`;

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt,
    }),
  });

  const tokenData = await tokenRes.json() as any;
  if (!tokenData.access_token) {
    throw new Error('Failed to obtain Google OAuth access token');
  }
  return tokenData.access_token;
}

export async function processInquirySave(data: any, env: { FIREBASE_PROJECT_ID?: string; FIREBASE_CLIENT_EMAIL?: string; FIREBASE_PRIVATE_KEY?: string; FIREBASE_SERVICE_ACCOUNT_JSON?: string; INQUIRIES_KV?: any; KV?: any; PUBLISH_SECRET?: string }) {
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

  let projectId = env.FIREBASE_PROJECT_ID;
  let clientEmail = env.FIREBASE_CLIENT_EMAIL;
  let privateKey = env.FIREBASE_PRIVATE_KEY;

  if (env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    try {
      const sa = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT_JSON);
      projectId = projectId || sa.project_id;
      clientEmail = clientEmail || sa.client_email;
      privateKey = privateKey || sa.client_secret || sa.private_key;
    } catch (e) {
      console.error('Failed to parse FIREBASE_SERVICE_ACCOUNT_JSON');
    }
  }

  if (!projectId || !clientEmail || !privateKey) {
    console.error('Firebase environment variables missing');
    return { status: 503, body: { success: false, error: '서버 설정이 완료되지 않았습니다. 관리자에게 문의해주세요.' } };
  }

  const docId = generateFirestoreId();
  const firestoreDocFields: any = {
    customerName: { stringValue: data.customerName.trim() },
    phone: { stringValue: data.phone.trim() },
    sido: { stringValue: data.sido.trim() },
    sigungu: { stringValue: data.sigungu.trim() },
    serviceType: { stringValue: data.serviceType },
    spaceType: { stringValue: data.spaceType },
    source: { stringValue: 'commercial' },
    status: { stringValue: 'new' },
    assignedTo: { nullValue: null },
    privacyAgreed: { booleanValue: true },
  };

  if (data.serviceType === 'regular' && data.cleaningFrequency) {
    firestoreDocFields.cleaningFrequency = { stringValue: data.cleaningFrequency };
  }

  if (data.additionalRequests && typeof data.additionalRequests === 'string' && data.additionalRequests.trim() !== '') {
    firestoreDocFields.additionalRequests = { stringValue: data.additionalRequests.trim() };
  }

  // Firestore documents:commit API with updateTransforms for server timestamp (REQUEST_TIME)
  const commitBody = {
    writes: [
      {
        update: {
          name: `projects/${projectId}/databases/(default)/documents/inquiries/${docId}`,
          fields: firestoreDocFields,
        },
        updateTransforms: [
          {
            fieldPath: 'createdAt',
            setToServerValue: 'REQUEST_TIME',
          },
        ],
      },
    ],
  };

  try {
    const accessToken = await getAccessToken(clientEmail, privateKey.replace(/\\n/g, '\n'));
    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents:commit`;
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(commitBody),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error('Firestore REST API commit error response:', errText);
      return { status: 500, body: { success: false, error: '데이터 저장 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.' } };
    }

    const resJson = await res.json() as any;
    if (!resJson.writeResults) {
      console.error('Firestore commit did not return writeResults');
      return { status: 500, body: { success: false, error: '데이터 저장 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.' } };
    }

    // Publish NEW_INQUIRY event to homebalance-realtime worker if PUBLISH_SECRET is configured
    if (env.PUBLISH_SECRET) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000); // 3s timeout
        const publishRes = await fetch('https://homebalance-realtime.ondaclean91.workers.dev/publish', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${env.PUBLISH_SECRET}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            type: 'NEW_INQUIRY',
            id: docId,
          }),
          signal: controller.signal,
        });
        clearTimeout(timeoutId);
        if (!publishRes.ok) {
          console.error('Realtime worker publish failed with status:', publishRes.status);
        }
      } catch (pubErr: any) {
        console.error('Realtime worker publish exception:', pubErr?.message || pubErr);
      }
    }

    return { status: 200, body: { success: true, id: docId } };
  } catch (err: any) {
    console.error('Firestore save exception occurred:', err?.message || err);
    return { status: 500, body: { success: false, error: '서버 통신 오류가 발생했습니다. 잠시 후 다시 시도해주세요.' } };
  }
}
