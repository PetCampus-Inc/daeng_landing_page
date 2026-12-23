'use client';

import { motion, useReducedMotion } from 'framer-motion';

import { Content } from '@/components/Content';
import { CompareIcon, NotebookIcon, SearchIcon } from '@/assets/icons';
import { cn } from '@/lib/tw';

const EASE = 'easeInOut' as const;

// 다운로드 수·등록 유치원 수·앱스토어 평점처럼 검증 가능한 실측 지표가 없는 수치는 표시하지 않고,
// 실제로 제공 중인 기능을 기준으로 소개한다.
const HIGHLIGHTS = [
  {
    icon: SearchIcon,
    title: '유치원 탐색',
    description: '우리 동네 강아지 유치원을 지도에서 한눈에 찾아볼 수 있어요.',
  },
  {
    icon: CompareIcon,
    title: '나란히 비교',
    description: '규모나 비용 같은 조건으로 골라 고민 중인 유치원을 비교해요.',
  },
  {
    icon: NotebookIcon,
    title: '알림장',
    description: '등하원부터 알림장·앨범까지 강아지의 하루를 함께 확인해요.',
  },
] as const;

function HighlightCard({
  highlight,
  isFirst,
}: {
  highlight: (typeof HIGHLIGHTS)[number];
  isFirst: boolean;
}) {
  const Icon = highlight.icon;

  return (
    <div
      className={cn(
        'flex flex-col items-center gap-4 border-t border-border py-6 text-center first:border-t-0',
        'md:col-span-4 md:w-full md:border-l md:border-t-0 md:border-border md:py-0 md:last:border-b-0',
        isFirst && 'md:border-l-0',
      )}
    >
      <Icon className="size-6 text-primary md:size-10" />

      <div className="flex w-full flex-col items-center gap-2">
        <span className="break-keep text-heading-1 font-bold text-primary md:text-display-3">
          {highlight.title}
        </span>
        <span className="break-keep text-body-2 font-medium text-foreground-muted md:text-body-1">
          {highlight.description}
        </span>
      </div>
    </div>
  );
}

export function TrustStatsSection({ className }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <section
      id="s03"
      className={cn(
        'fixed-trust-section tablet-trust-section tablet-viewport-section flex w-full items-center justify-center bg-background pt-12 pb-6 md:py-28',
        className,
      )}
    >
      <Content>
        <motion.h2
          className="flex w-full flex-col gap-1 text-center text-heading-3 font-bold md:gap-2 md:text-left md:text-display-3"
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <span className="inline-flex items-center justify-center md:justify-start md:whitespace-nowrap">
            <span className="mr-1 inline-flex items-center gap-1 rounded-full bg-surface-accent px-4 py-1 text-heading-3 text-primary md:mr-2 md:text-display-3">
              <SearchIcon className="size-6 md:size-9" />
              탐색
            </span>
            {'부터'}
            <span className="mx-1 inline-flex items-center gap-1 rounded-full bg-surface-accent px-4 py-1 text-heading-3 text-primary md:mx-2 md:text-display-3">
              <NotebookIcon className="size-6 md:size-9" />
              알림장
            </span>
            {'까지,'}
          </span>
          <span className="md:whitespace-nowrap">강아지 유치원 생활을 한 곳에 모아놨어요</span>
        </motion.h2>

        <motion.div
          className="mt-5 flex flex-col md:mt-24 md:grid md:grid-cols-12 md:items-stretch md:gap-4 xl:gap-6"
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.1 }}
        >
          {HIGHLIGHTS.map((highlight, i) => (
            <HighlightCard key={highlight.title} highlight={highlight} isFirst={i === 0} />
          ))}
        </motion.div>
      </Content>
    </section>
  );
}
