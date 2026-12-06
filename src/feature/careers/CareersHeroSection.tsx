'use client';

import { motion } from 'framer-motion';

import { Content } from '@/components/Content';
import { cn } from '@/lib/tw';

import { careersTypography } from './typography';

export function CareersHeroSection({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        'flex w-full justify-center bg-linear-to-b from-surface-accent to-transparent pt-header',
        className,
      )}
    >
      <Content className="flex min-h-120 flex-col justify-end py-16 md:min-h-140 md:py-24 xl:py-32">
        <motion.div
          className="max-w-180"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <p className={cn(careersTypography.sectionGuide, 'font-semibold text-primary')}>
            Join us
          </p>
          <h1 className={cn(careersTypography.sectionMain, 'mt-4 font-bold text-foreground')}>
            똑독의 다음 이야기를 함께 만들어요
          </h1>
          <p
            className={cn(
              careersTypography.sectionSupporting,
              'mt-2 text-foreground-muted xl:mt-4',
            )}
          >
            실제 사용자가 있는 반려견 유치원 플랫폼, 똑독의 다음 버전를 함께 만들어갈 팀원을
            찾습니다. 기존 팀원들이 온보딩과 인수인계를 도와드릴게요.
          </p>
        </motion.div>
      </Content>
    </section>
  );
}
