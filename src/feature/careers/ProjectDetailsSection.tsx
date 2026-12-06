import { Content } from '@/components/Content';
import { cn } from '@/lib/tw';

import { careersTypography } from './typography';

const work = [
  {
    title: '운영 환경 개선',
    description: '사용자와 예약 정보를 관리하는 Admin 기능을 만들고 반복적인 운영 업무를 줄입니다.',
  },
  {
    title: '예약과 결제',
    description: '탐색부터 예약, 결제까지 이어지는 경험을 기획하고 함께 구현합니다.',
  },
  {
    title: '사용자와 함께 성장',
    description:
      '사용자 의견과 사용성 테스트를 바탕으로 문제를 찾고, 배포 후 반응을 확인하며 개선합니다.',
  },
  {
    title: 'AI 도구 활용',
    description:
      '리서치와 문서화, 개발 협업에 AI 도구를 활용하며 문제를 더 빠르게 해결하는 방법을 실험합니다.',
  },
];

export function ProjectDetailsSection() {
  return (
    <section className="flex w-full justify-center bg-surface">
      <Content className="py-10 md:py-14">
        <details className="group overflow-hidden rounded-r4 border border-border bg-white transition-colors open:border-primary/30">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 bg-surface-accent/50 p-6 transition-colors hover:bg-surface-accent focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-primary md:p-8 marker:content-none [&::-webkit-details-marker]:hidden">
            <span className="flex min-w-0 flex-col items-start gap-2">
              <span className="text-caption-1 font-semibold text-primary">OUR NEXT CHAPTER</span>
              <span className={cn(careersTypography.contentMain, 'font-bold text-foreground')}>
                함께 만들어갈 똑독의 다음 이야기
              </span>
              <span
                className={cn(
                  careersTypography.contentSupporting,
                  'font-normal text-foreground-muted',
                )}
              >
                어떤 변화를 만들어갈지, 어떻게 함께할지 살펴보세요.
              </span>
            </span>
            <span className="flex shrink-0 items-center gap-2 text-label font-semibold text-primary">
              <span className="hidden sm:inline group-open:hidden">자세히 보기</span>
              <span className="hidden group-open:sm:inline">접기</span>
              <span
                aria-hidden="true"
                className="flex size-10 items-center justify-center rounded-full bg-white text-xl transition-transform group-open:rotate-180"
              >
                ⌄
              </span>
            </span>
          </summary>
          <div className="flex flex-col gap-10 border-t border-border p-6">
            <div className="max-w-180">
              <h2 className={cn(careersTypography.contentMain, 'font-semibold text-foreground')}>
                실제 사용자와 함께 만드는 똑독의 다음 버전
              </h2>
              <p className={cn(careersTypography.contentSupporting, 'mt-3 text-foreground-muted')}>
                똑독은 Android와 iOS에서 운영 중인 반려견 유치원 플랫폼입니다. 매달 300~400명의
                사용자가 이용하는 서비스를 함께 운영하며, 사용자와 운영 과정에서 발견한 문제를
                해결합니다.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {work.map((item) => (
                <div key={item.title} className="rounded-r4 border border-border bg-white p-6">
                  <h3
                    className={cn(careersTypography.contentMain, 'font-semibold text-foreground')}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={cn(
                      careersTypography.contentSupporting,
                      'mt-2 text-foreground-muted',
                    )}
                  >
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h3 className={cn(careersTypography.contentMain, 'font-semibold text-foreground')}>
                  이렇게 함께해요
                </h3>
                <p
                  className={cn(careersTypography.contentSupporting, 'mt-3 text-foreground-muted')}
                >
                  활동 기간은 3개월이며, 주 1회 오프라인 미팅을 지향합니다. 스터디룸 비용 외 추가
                  비용은 없습니다. 기존 직군별 팀원이 온보딩과 인수인계를 도와드려요.
                </p>
              </div>
              <div>
                <h3 className={cn(careersTypography.contentMain, 'font-semibold text-foreground')}>
                  이런 분을 기다려요
                </h3>
                <p
                  className={cn(careersTypography.contentSupporting, 'mt-3 text-foreground-muted')}
                >
                  주 1회 오프라인 미팅에 참여할 수 있고, 실제 서비스 운영과 사용자 피드백을 바탕으로
                  한 개선에 관심 있는 분. 서로 다른 직군과 협업하며 맡은 역할을 책임감 있게 이어갈
                  분을 기다립니다.
                </p>
              </div>
            </div>
            <p className={cn(careersTypography.contentSupporting, 'text-foreground-muted')}>
              현재 기획, 디자인, 프론트엔드, 백엔드 팀원이 각 1명씩 함께하고 있습니다. 팀원이 모이면
              모집을 마감하며, 프로젝트 상세 내용은 신청 후 안내해 드립니다.
            </p>
          </div>
        </details>
      </Content>
    </section>
  );
}
