import type { Metadata } from 'next';

import { CareersContent } from '@/feature/careers/CareersContent';

export const metadata: Metadata = {
  title: '함께하기 | 똑독',
  description: '실제 운영 중인 반려견 유치원 플랫폼 똑독의 다음 버전를 함께 만들 팀원을 찾습니다.',
};

export default function CareersPage() {
  return <CareersContent />;
}
