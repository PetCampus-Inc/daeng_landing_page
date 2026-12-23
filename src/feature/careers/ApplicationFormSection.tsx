'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

import { Content } from '@/components/Content';
import { cn } from '@/lib/tw';
import { POSITIONS } from '@/constants/careers';

import { careersTypography } from './typography';

interface ApplicationFormSectionProps {
  className?: string;
  selectedPosition?: string;
}

export function ApplicationFormSection({
  className,
  selectedPosition = '',
}: ApplicationFormSectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    gender: '',
    residence: '',
    position: '',
    employment: '',
    portfolio: '',
    introduction: '',
    wantsJoinNotification: false,
    privacyConsent: false,
  });

  useEffect(() => {
    if (selectedPosition) {
      setFormData((prev) => ({ ...prev, position: selectedPosition }));
    }
  }, [selectedPosition]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    const nextValue =
      e.target instanceof HTMLInputElement && e.target.type === 'checkbox'
        ? e.target.checked
        : value;

    setFormData((prev) => ({ ...prev, [name]: nextValue }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.privacyConsent) {
      return;
    }

    const positionTitle =
      POSITIONS.find((p) => p.id === formData.position)?.title || formData.position;

    const applicationData = {
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      gender: formData.gender,
      residence: formData.residence,
      position: positionTitle,
      employment: formData.employment,
      portfolio: formData.portfolio || '',
      introduction: formData.introduction,
      wantsJoinNotification: formData.wantsJoinNotification,
    };
    const joinNotificationLabel = formData.wantsJoinNotification ? '희망' : '희망하지 않음';

    void fetch(
      'https://script.google.com/macros/s/AKfycbyQB_cyVr2lHyeKZHUlbOLqVgKNXW8zoMfj0H7DPj85JNYWTL4uCCzHZEmm053rkCDG/exec',
      {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          ...applicationData,
          introduction: `${applicationData.introduction}\n\n[합류 여부 안내: ${joinNotificationLabel}]`,
        }),
        keepalive: true,
      },
    ).catch((error) => {
      console.error('지원서 제출에 실패했습니다.', error);
    });

    void fetch('https://admin.knockdog.net/api/careers/application-alert', {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(applicationData),
      keepalive: true,
    }).catch((error) => {
      console.error('지원 알림 전송에 실패했습니다.', error);
    });

    alert('신청해 주셔서 감사합니다! 내용을 살펴본 뒤 연락드릴게요.');
    setFormData({
      name: '',
      phone: '',
      email: '',
      gender: '',
      residence: '',
      position: '',
      employment: '',
      portfolio: '',
      introduction: '',
      wantsJoinNotification: false,
      privacyConsent: false,
    });
  };

  const inputClassName =
    'w-full rounded-r3 border border-border bg-white px-4 py-3 text-body-1 text-foreground transition-colors duration-140 placeholder:text-neutral-400 focus:border-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';
  const labelClassName = 'text-label font-semibold text-foreground';

  return (
    <section className={cn('flex w-full justify-center bg-surface', className)}>
      <Content className="flex flex-col gap-10 py-16 md:py-24 xl:py-32">
        <motion.div
          className="max-w-180"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <p className={cn(careersTypography.sectionGuide, 'font-semibold text-primary')}>
            Join us
          </p>
          <h2 className={cn(careersTypography.sectionMain, 'mt-4 font-bold text-foreground')}>
            함께하기
          </h2>
          <p
            className={cn(
              careersTypography.sectionSupporting,
              'mt-2 text-foreground-muted xl:mt-4',
            )}
          >
            관심 분야와 함께하고 싶은 이야기를 남겨주시면 내용을 살펴본 뒤 연락드릴게요.
          </p>
        </motion.div>

        <motion.form
          className="flex flex-col gap-6 rounded-r5 border border-border bg-white p-6 md:p-8"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.1 }}
        >
          <div className="grid grid-cols-2 gap-6 max-md:grid-cols-1">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className={labelClassName}>
                이름 <span className="text-primary">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="홍길동"
                required
                className={inputClassName}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="phone" className={labelClassName}>
                연락처 <span className="text-primary">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="010-1234-5678"
                required
                className={inputClassName}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className={labelClassName}>
                이메일 <span className="text-primary">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@email.com"
                required
                className={inputClassName}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="gender" className={labelClassName}>
                성별 <span className="text-primary">*</span>
              </label>
              <select
                id="gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
                className={inputClassName}
              >
                <option value="">성별을 선택해주세요</option>
                <option value="남성">남성</option>
                <option value="여성">여성</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="residence" className={labelClassName}>
                거주지역 <span className="text-primary">*</span>
              </label>
              <input
                type="text"
                id="residence"
                name="residence"
                value={formData.residence}
                onChange={handleChange}
                placeholder="예) 서울 강동구"
                required
                className={inputClassName}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="position" className={labelClassName}>
                관심 분야 <span className="text-primary">*</span>
              </label>
              <select
                id="position"
                name="position"
                value={formData.position}
                onChange={handleChange}
                required
                className={inputClassName}
              >
                <option value="">관심 분야를 선택해주세요</option>
                {POSITIONS.map((pos) => (
                  <option key={pos.id} value={pos.id}>
                    {pos.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="employment" className={labelClassName}>
                재직여부 <span className="text-primary">*</span>
              </label>
              <select
                id="employment"
                name="employment"
                value={formData.employment}
                onChange={handleChange}
                required
                className={inputClassName}
              >
                <option value="">재직여부를 선택해주세요</option>
                <option value="재직중">재직중</option>
                <option value="구직중">구직중</option>
                <option value="학생">학생</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="portfolio" className={labelClassName}>
              나를 소개할 수 있는 링크 <span className="text-foreground-muted">(선택)</span>
            </label>
            <input
              type="url"
              id="portfolio"
              name="portfolio"
              value={formData.portfolio}
              onChange={handleChange}
              placeholder="https://..."
              className={inputClassName}
            />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="introduction" className={labelClassName}>
                자기소개 <span className="text-primary">*</span>
              </label>
              <span className="text-caption-1 font-semibold text-foreground-muted">
                {formData.introduction.length} / 100자
              </span>
            </div>
            <textarea
              id="introduction"
              name="introduction"
              value={formData.introduction}
              onChange={handleChange}
              placeholder="간단한 자기소개와 함께하고 싶은 이유를 100자 이내로 적어주세요."
              required
              rows={2}
              maxLength={100}
              className={cn(inputClassName, 'resize-none')}
            />
          </div>

          <label htmlFor="wantsJoinNotification" className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              id="wantsJoinNotification"
              name="wantsJoinNotification"
              checked={formData.wantsJoinNotification}
              onChange={handleChange}
              className="mt-0.5 size-5 shrink-0 accent-primary"
            />
            <span className="flex flex-col gap-1">
              <span className={labelClassName}>최종 합류 여부를 안내받고 싶습니다.</span>
              <span className="text-13 text-foreground-muted">
                체크하시면 최종 합류 여부가 결정된 후 입력하신 연락처로 안내해 드립니다.
              </span>
            </span>
          </label>

          <div
            id="privacyConsentNotice"
            className="flex flex-col gap-3 rounded-r3 border border-border bg-surface p-4 md:p-5"
          >
            <p className="text-body-2 font-semibold text-foreground">개인정보 수집·이용 안내</p>
            <dl className="flex flex-col gap-2 text-caption-1 text-foreground-muted">
              <div className="flex flex-col gap-1">
                <dt className="font-semibold text-foreground">수집·이용 목적</dt>
                <dd>Knockdog 팀원 모집 검토, 합류 여부 및 결과 안내</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="font-semibold text-foreground">수집 항목</dt>
                <dd className="flex flex-col gap-1">
                  <span>
                    [필수] 이름, 연락처, 이메일, 성별, 거주지역, 관심 분야, 재직여부, 자기소개
                  </span>
                  <span>[선택] 나를 소개할 수 있는 링크(포트폴리오)</span>
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="font-semibold text-foreground">보유 및 이용 기간</dt>
                <dd className="text-body-2 font-bold text-foreground">
                  모집 종료 후 3개월 이내 삭제
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="font-semibold text-foreground">동의 거부 권리 및 불이익</dt>
                <dd>
                  개인정보 수집·이용 동의를 거부할 권리가 있으며, 동의를 거부하실 경우 팀원 모집
                  신청이 제한됩니다.
                </dd>
              </div>
            </dl>
          </div>

          <label htmlFor="privacyConsent" className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              id="privacyConsent"
              name="privacyConsent"
              checked={formData.privacyConsent}
              onChange={handleChange}
              required
              aria-describedby="privacyConsentNotice"
              className="mt-0.5 size-5 shrink-0 accent-primary"
            />
            <span className={labelClassName}>[필수] 개인정보 수집·이용에 동의합니다.</span>
          </label>

          <button
            type="submit"
            className="h-11 w-full rounded-r3 bg-primary px-6 text-label-lg font-bold text-primary-foreground transition-colors duration-140 hover:bg-orange-600 active:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            함께하기 신청
          </button>
        </motion.form>
      </Content>
    </section>
  );
}
