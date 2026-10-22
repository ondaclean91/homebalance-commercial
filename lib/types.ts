export type SpaceType = 'office' | 'hospital' | 'store' | 'academy' | 'etc';

export interface QuoteData {
  spaceType: SpaceType;
  areaSize: number; // in pyung (평)
  frequency: 'weekly_1' | 'weekly_2_3' | 'daily_5' | 'deep_clean' | 'one_time';
  additionalServices: string[];
  name: string;
  phone: string;
  location: string;
}

export interface InquiryItem {
  id: string;
  name: string;
  phone: string;
  spaceType: string;
  areaSize: string;
  frequency: string;
  createdAt: string;
  status: '접수완료' | '상담대기' | '방문견적예정' | '계약완료';
  memo?: string;
}

export interface ServiceCardProps {
  title: string;
  tag: string;
  image: string;
  badgeText?: string;
  features: string[];
}
