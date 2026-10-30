import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: '홈밸런스 | 사무실·상가·병원·학원 정기청소 전문업체',
  description: '홈밸런스는 사무실청소, 상가청소, 병원청소, 학원청소 전문업체입니다. 100% 직영 전문팀이 사업장 환경에 맞춰 정기청소 및 일회성 대청소 서비스를 제공합니다.',
  keywords: [
  '홈밸런스', 
  '사무실청소', 
  '상가청소', 
  '병원청소',
  '학원청소', 
  '학교청소', 
  '사업장청소', 
  '정기청소', 
  '청소업체', 
  '전문청소업체', 
  '일회성대청소', 
  '대청소',
  ],
  
   

   metadataBase: new URL('https://xn--zl2b91f70gtyw.kr'),

alternates: {
  canonical: '/',
},

openGraph: {
  title: '홈밸런스 | 사무실·상가·병원·학원 정기청소 전문업체',
  description:
    '홈밸런스는 사무실청소, 상가청소, 병원청소, 학원청소 전문업체입니다. 100% 직영 전문팀이 사업장 환경에 맞춰 정기청소 및 일회성 대청소 서비스를 제공합니다.',
  url: 'https://xn--zl2b91f70gtyw.kr',
  siteName: '홈밸런스',
  locale: 'ko_KR',
  type: 'website',
  images: [
    {
      url: 'https://xn--zl2b91f70gtyw.kr/images/homeco.jpg',
      width: 1200,
      height: 630,
      alt: '홈밸런스 로고',
    },
  ],
},
twitter: {
  card: 'summary_large_image',
  title: '홈밸런스 | 사무실·상가·병원·학원 정기청소 전문업체',
  description: '홈밸런스는 사무실청소, 상가청소, 병원청소, 학원청소 전문업체입니다. 100% 직영 전문팀이 사업장 환경에 맞춰 정기청소 및 일회성 대청소 서비스를 제공합니다.',
  images: ['https://xn--zl2b91f70gtyw.kr/images/homeco.jpg'],
},
   
    icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
};


import GoogleAnalytics from '@/components/GoogleAnalytics';

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="ko">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/favicon.ico" />
      </head>
      <body suppressHydrationWarning>
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
