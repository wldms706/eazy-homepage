'use client';

import { SETUP_FOURTH_FORM_EMBED } from '@/lib/setup-intake';
import { SETUP_CAL_LINK, FIT_CAL_LINK } from '@/lib/cal-booking';
import { useEffect, useState, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import styles from './SuccessClient.module.css';
import SeminarSurveyEmbed from '@/components/SeminarSurveyEmbed';
import { SECOND_SEMINAR_FORM_EMBED, SECOND_SEMINAR_FORM_URL, SECOND_SEMINAR_NAME, SEMINAR_SURVEY_URL, SEMINAR_SURVEY_EMBED, SEMINAR_SURVEY_LABEL, SEMINAR_SURVEY_DESCRIPTION } from '@/lib/seminar-survey';
import KakaoChannelButton from '@/components/KakaoChannelButton';
import { fbqTrack, fbqInitWithUser } from '@/lib/fbq';
import Cal, { getCalApi } from '@calcom/embed-react';

type BookingCal = { namespace: string; link: string; brandColor?: string; layout?: 'month_view' | 'week_view'; inline?: boolean };

// 프리뷰 모드용 가짜 데이터 (실제 결제 없이 UI 확인용)
const PREVIEW_DATA: Record<string, {
  productType: 'video' | 'program' | 'document' | 'service';
  productName: string;
  amount: number;
  embedFormSrc?: string | null;
  nextStepUrl?: string | null;
  nextStepDesc?: string | null;
  nextStepLabel?: string | null;
  bookingUrl?: string | null;
  bookingLabel?: string | null;
  bookingCal?: BookingCal | null;
  videoUrl?: string | null;
  fileUrl?: string | null;
  fileName?: string | null;
  fileSize?: string | null;
}> = {
  'homepage-reels': {
    productType: 'service', productName: '홈페이지 + 릴스 3편 제작 패키지', amount: 1320000,
    embedFormSrc: 'https://tally.so/embed/0VVAD6?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1',
    nextStepUrl: 'https://tally.so/r/0VVAD6', nextStepLabel: '제작 신청서 작성하기',
    nextStepDesc: '신청서와 사진·영상 자료를 제출해주세요. 확인 후 카톡으로 안내드립니다. 메타광고 강의는 나의 강의실에서 확인하세요.',
  },
  'seminar-2': {
    productType: 'service',
    productName: SECOND_SEMINAR_NAME,
    amount: 149000,
    embedFormSrc: SECOND_SEMINAR_FORM_EMBED,
    nextStepUrl: SECOND_SEMINAR_FORM_URL,
    nextStepLabel: '2차 신청서 · 12월 10일',
    nextStepDesc: '결제 후 2차 신청서를 꼭 제출해주세요.',
  },
  seminar: {
    productType: 'service',
    productName: '반영구 대전환 세미나 · 반플루언서',
    amount: 149000,
    embedFormSrc: SEMINAR_SURVEY_EMBED,
    nextStepUrl: SEMINAR_SURVEY_URL,
    nextStepLabel: SEMINAR_SURVEY_LABEL,
    nextStepDesc: SEMINAR_SURVEY_DESCRIPTION,
  },
  consulting: {
    productType: 'service',
    productName: 'EAZY 1:1 뷰티샵 매출 구조 실전 클래스',
    amount: 165000,
    nextStepUrl: 'https://forms.gle/xFuQ4ovrMgkf83776',
    nextStepLabel: '사전 질문지 작성하러 가기',
    bookingLabel: '상담 일정 예약',
    bookingCal: {
      namespace: 'fit-컨설팅',
      link: FIT_CAL_LINK,
      brandColor: '#001cff',
      layout: 'month_view',
      inline: true,
    },
  },
  homepage: {
    productType: 'service',
    productName: '뷰티샵 홈페이지 만들기 · BASIC',
    amount: 550000,
    nextStepUrl: 'https://forms.gle/TDg78h3QomJfoaQCA',
    nextStepLabel: '제작 요청서 작성하러 가기',
    nextStepDesc: '홈페이지에 들어갈 매장 정보·시술 소개·사진을 알려주시면 제작을 시작합니다.',
  },
  eazysetup: {
    productType: 'program',
    productName: 'EAZY SETUP · 뷰티샵 매출 구조 실행 패키지',
    amount: 3300000,
    embedFormSrc: SETUP_FOURTH_FORM_EMBED,
    nextStepLabel: '진행 정보 작성',
    nextStepDesc: '기획과 홈페이지 제작에 필요한 정보를 한 번에 받습니다. 아래에서 바로 작성해주세요.',
    bookingLabel: '기획 1:1 미팅 예약',
    bookingCal: {
      namespace: '60min',
      link: SETUP_CAL_LINK,
      brandColor: '#001cff',
      layout: 'month_view',
      inline: true,
    },
  },
  reels: {
    productType: 'video',
    productName: '따라만 하면 매출로 연결되는 릴스 만들기',
    amount: 209000,
    videoUrl: 'https://iframe.mediadelivery.net/embed/678577/2e4b2bbf-a7ce-4291-82ba-8831135cd2bd',
  },
};

export default function SuccessClient() {
  const params = useSearchParams();
  const paymentKey = params.get('paymentKey');
  const orderId = params.get('orderId');
  const amount = params.get('amount');
  const preview = params.get('preview');

  const [status, setStatus] = useState<'confirming' | 'success' | 'failed'>('confirming');
  const [errorMsg, setErrorMsg] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [productType, setProductType] = useState<'video' | 'program' | 'document' | 'service' | null>(null);
  const [fileUrl, setFileUrl] = useState('');
  const [fileName, setFileName] = useState('');
  const [fileSize, setFileSize] = useState('');
  const [productName, setProductName] = useState('');
  const [embedFormSrc, setEmbedFormSrc] = useState<string | null>(null);
  const [nextStepUrl, setNextStepUrl] = useState<string | null>(null);
  const [nextStepLabel, setNextStepLabel] = useState<string | null>(null);
  const [nextStepDesc, setNextStepDesc] = useState<string | null>(null);
  const [bookingUrl, setBookingUrl] = useState<string | null>(null);
  const [bookingLabel, setBookingLabel] = useState<string | null>(null);
  const [bookingCal, setBookingCal] = useState<BookingCal | null>(null);
  const purchaseTracked = useRef(false);
  const isCreationPackage = productName === '홈페이지 + 릴스 3편 제작 패키지';
  const isSeminar = embedFormSrc === SEMINAR_SURVEY_EMBED || embedFormSrc === SECOND_SEMINAR_FORM_EMBED;

  useEffect(() => {
    // 프리뷰 모드: 실제 결제 없이 결제 완료 UI 확인용
    if (preview && PREVIEW_DATA[preview]) {
      const d = PREVIEW_DATA[preview];
      setProductType(d.productType);
      setProductName(d.productName);
      setEmbedFormSrc(d.embedFormSrc ?? null);
      setNextStepUrl(d.nextStepUrl ?? null);
      setNextStepDesc(d.nextStepDesc ?? null);
      setNextStepLabel(d.nextStepLabel ?? null);
      setBookingUrl(d.bookingUrl ?? null);
      setBookingLabel(d.bookingLabel ?? null);
      setBookingCal(d.bookingCal ?? null);
      setVideoUrl(d.videoUrl ?? '');
      setFileUrl(d.fileUrl ?? '');
      setFileName(d.fileName ?? '');
      setFileSize(d.fileSize ?? '');
      setStatus('success');
      return;
    }

    const confirmPayment = async () => {
      if (!paymentKey || !orderId || !amount) {
        setStatus('failed');
        setErrorMsg('결제 정보가 누락되었습니다.');
        return;
      }

      try {
        // 주문자 정보 가져오기 (sessionStorage)
        const buyerStr = sessionStorage.getItem('order_buyer');
        const buyer = buyerStr ? JSON.parse(buyerStr) : null;

        const res = await fetch('/api/payments/confirm', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            paymentKey,
            orderId,
            amount: Number(amount),
            buyer,
          }),
        });

        if (!res.ok) {
          const data = await res.json();
          if (data.code === 'SEMINAR_SOLD_OUT') {
            window.location.replace('/banfluencer/waitlist');
            return;
          }
          throw new Error(data.error || '결제 승인에 실패했습니다.');
        }

        const data = await res.json();
        setVideoUrl(data.videoUrl || '');
        setProductType(data.productType || null);
        setFileUrl(data.fileUrl || '');
        setFileName(data.fileName || '');
        setFileSize(data.fileSize || '');
        setProductName(data.productName || '');
        setEmbedFormSrc(data.embedFormSrc || null);
        setNextStepUrl(data.nextStepUrl || null);
        setNextStepDesc(data.nextStepDesc || null);
        setNextStepLabel(data.nextStepLabel || null);
        setBookingUrl(data.bookingUrl || null);
        setBookingLabel(data.bookingLabel || null);
        setBookingCal(data.bookingCal || null);

        // 주문번호에서 productId 추출 (ORDER_reels-class_timestamp)
        const pid = orderId?.match(/^ORDER_(.+)_\d+$/)?.[1] || '';

        // 메타 픽셀 · 구매 완료 이벤트 (매출 최적화 · ROAS 측정)
        if (!purchaseTracked.current) {
          purchaseTracked.current = true;

          // 고급 매칭 · 결제자 정보로 픽셀 재초기화 (매칭 품질 최대치)
          if (buyer?.email || buyer?.phone || buyer?.name) {
            fbqInitWithUser({
              email: buyer.email,
              phone: buyer.phone,
              name: buyer.name,
            });
          }

          fbqTrack('Purchase', {
            content_ids: pid ? [pid] : undefined,
            content_name: data.productName || undefined,
            content_type: 'product',
            content_category: 'course',
            value: Number(amount),
            currency: 'KRW',
            num_items: 1,
          });
        }

        setStatus('success');
        sessionStorage.removeItem('order_buyer');
      } catch (err) {
        console.error(err);
        setStatus('failed');
        setErrorMsg(err instanceof Error ? err.message : '결제 처리 중 오류가 발생했습니다.');
      }
    };

    confirmPayment();
  }, [paymentKey, orderId, amount]);

  // 탈리 임베드 스크립트 (폼 높이 자동조절용)
  useEffect(() => {
    if (!embedFormSrc || embedFormSrc === SEMINAR_SURVEY_EMBED || embedFormSrc === SECOND_SEMINAR_FORM_EMBED) return;
    const SRC = 'https://tally.so/widgets/embed.js';
    if (document.querySelector(`script[src="${SRC}"]`)) return;
    const script = document.createElement('script');
    script.src = SRC;
    script.async = true;
    document.body.appendChild(script);
  }, [embedFormSrc]);

  // Cal.com 팝업 임베드 초기화 (bookingCal 있을 때만)
  useEffect(() => {
    if (!bookingCal) return;
    (async () => {
      try {
        const cal = await getCalApi({ namespace: bookingCal.namespace });
        cal('ui', {
          cssVarsPerTheme: {
            light: { 'cal-brand': bookingCal.brandColor || '#001cff' },
            dark: { 'cal-brand': '#ffffff' },
          },
          hideEventTypeDetails: false,
          layout: bookingCal.layout || 'month_view',
        });
      } catch (e) {
        console.warn('[Cal.com] 임베드 초기화 실패', e);
      }
    })();
  }, [bookingCal]);

  return (
    <div style={{ minHeight: '100vh', background: '#fff', display: 'flex', flexDirection: 'column' }}>
      {preview && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
          background: 'linear-gradient(90deg, #1a1a1a, #333)',
          color: '#FFE082', padding: '10px 20px', textAlign: 'center',
          fontSize: 12, fontWeight: 700, letterSpacing: 1.5,
        }}>
          📌 <strong style={{ color: '#fff' }}>PREVIEW MODE</strong> · 실제 결제 X · 결제 완료 후 손님이 보게 될 화면
        </div>
      )}
      <header style={{ position: 'fixed', top: preview ? 36 : 0, left: 0, right: 0, zIndex: 100, background: 'rgba(17,17,17,0.95)', backdropFilter: 'blur(20px)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontSize: '1.2rem', fontWeight: 900, color: '#fff', border: '2px solid rgba(255,255,255,0.3)', padding: '4px 12px', borderRadius: 8, textDecoration: 'none' }}>EAZY.</Link>
        </div>
      </header>

      <main className={isSeminar ? styles.seminarMain : undefined} style={{ flex: 1, maxWidth: 720, margin: '0 auto', padding: isSeminar ? undefined : '120px 24px 80px', width: '100%' }}>
        {status === 'confirming' && (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <p style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 8 }}>결제 확인 중...</p>
            <p style={{ fontSize: '0.9rem', color: '#888' }}>잠시만 기다려주세요</p>
          </div>
        )}

        {status === 'success' && (
          <div>
            <div style={{ textAlign: 'center', padding: '20px 0 40px' }}>
              <div style={{ width: 64, height: 64, background: '#2A5FFF', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '2rem', marginBottom: 16 }}>✓</div>
              <h1 style={{ fontSize: '1.6rem', fontWeight: 900, marginBottom: 8 }}>결제가 완료되었습니다</h1>
              <p style={{ fontSize: '0.95rem', color: '#666' }}>
                {isSeminar ? '결제 후 사전 설문을 꼭 작성하고 제출해주세요.'
                  : productType === 'document' ? '지금 바로 자료를 다운로드 받으세요.'
                  : productType === 'service' ? (isCreationPackage ? '아래 제작 신청서를 작성해주세요. 자료 확인 후 카톡으로 안내드립니다.' : '24시간 이내에 카톡으로 연락드릴게요.')
                  : productType === 'program' ? '아래 폼을 작성하신 뒤, 1:1 미팅 일정을 잡아주세요.'
                  : '강의는 [내 강의실]에서 바로 보실 수 있어요.'}
              </p>
            </div>

            {/* 강의(영상) 구매 · 내 강의실 안내 (크게, 눈에 띄게) */}
            {productType === 'video' && (
              <div style={{
                background: 'linear-gradient(135deg, #2A5FFF 0%, #5B82FF 100%)',
                borderRadius: 18, padding: '26px 24px', marginBottom: 32, color: '#fff', textAlign: 'center',
              }}>
                <p style={{ fontSize: '0.75rem', fontWeight: 800, letterSpacing: '2px', color: 'rgba(255,255,255,0.9)', marginBottom: 10 }}>
                  🎬 강의 보는 곳
                </p>
                <p style={{ fontSize: '1.15rem', fontWeight: 900, lineHeight: 1.6, marginBottom: 8, wordBreak: 'keep-all' }}>
                  구매하신 강의는 <span style={{ color: '#FFE082' }}>[내 강의실]</span>에서<br />
                  언제든 보실 수 있어요!
                </p>
                <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.9)', lineHeight: 1.7, marginBottom: 20, wordBreak: 'keep-all' }}>
                  상단 메뉴 <strong>[내 강의실]</strong> 또는 아래 버튼으로 들어가서<br />
                  강의를 눌러 바로 시청하세요 🙂
                </p>
                <Link href="/my-courses" style={{
                  display: 'block', textAlign: 'center',
                  background: '#fff', color: '#2A5FFF',
                  padding: '16px 24px', borderRadius: 12,
                  fontSize: '1.02rem', fontWeight: 900, textDecoration: 'none',
                }}>
                  📚 내 강의실에서 강의 보기 →
                </Link>
              </div>
            )}

            {(productType === 'service' || productType === 'program') && (nextStepUrl || embedFormSrc) && (
              <div style={{ marginBottom: 32 }}>
                <div className={isSeminar ? styles.seminarPanel : undefined} style={{
                  background: 'linear-gradient(135deg, #2A5FFF 0%, #5B82FF 100%)',
                  borderRadius: 20,
                  padding: isSeminar ? undefined : '32px 28px',
                  color: '#fff',
                }}>
                  <p style={{ fontSize: '0.75rem', fontWeight: 800, color: 'rgba(255,255,255,0.9)', letterSpacing: '2.5px', marginBottom: 14, textAlign: 'center' }}>
                    ⚡ NEXT STEPS · 마지막 {(bookingUrl || bookingCal) ? '2단계' : '1단계'}
                  </p>
                  <h2 style={{ fontSize: '1.3rem', fontWeight: 900, lineHeight: 1.5, marginBottom: 10, wordBreak: 'keep-all', textAlign: 'center' }}>
                    {productName} 결제 완료!
                  </h2>
                  <p style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.9)', lineHeight: 1.7, marginBottom: 26, wordBreak: 'keep-all', textAlign: 'center' }}>
                    {isSeminar ? (<>결제 후 <strong style={{ color: '#FFE082' }}>사전 설문을 꼭 작성해주세요.</strong><br />마지막 제출 버튼까지 눌러주셔야<br />답변이 전달됩니다.</>) : (<>아래 <span style={{ color: '#FFE082', fontWeight: 800 }}>{(bookingUrl || bookingCal) ? '2가지' : '1가지'}만 완료</span>하시면<br />{isCreationPackage ? '제작 접수가 완료돼요.' : '상담 준비가 끝나요.'}</>)}
                  </p>

                  {/* STEP 1: 사전 질문지 */}
                  <div style={{
                    background: isSeminar ? 'transparent' : 'rgba(255,255,255,0.08)',
                    border: isSeminar ? 'none' : '1px solid rgba(255,255,255,0.15)',
                    borderRadius: 14,
                    padding: isSeminar ? '8px 0' : '20px 22px',
                    marginBottom: 14,
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                      <span style={{
                        background: '#FFE082', color: '#1a1a1a',
                        width: 28, height: 28, borderRadius: '50%',
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: 900, fontSize: '0.85rem', flexShrink: 0,
                      }}>1</span>
                      <p style={{ fontSize: '1rem', fontWeight: 800, color: '#fff' }}>
                        {nextStepLabel ? nextStepLabel.replace(/ ?작성하러 가기$/, ' 작성') : '사전 질문지 작성'}
                      </p>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.8)', lineHeight: 1.7, marginBottom: 14, wordBreak: 'keep-all' }}>
                      {nextStepDesc || '원장님 인스타·블로그·플레이스와 스토리를 알려주시면 사전 분석을 진행합니다.'}
                    </p>
                    {isSeminar ? <SeminarSurveyEmbed src={embedFormSrc || undefined} url={nextStepUrl || undefined} title={nextStepLabel || undefined} /> : embedFormSrc ? (
                      // 폼을 화면에 그대로 띄운다 (다른 페이지로 안 보냄)
                      // 탈리는 transparentBackground이라 흰 카드 위에 올려야 글씨가 보인다
                      <div style={{
                        background: '#fff',
                        borderRadius: 12,
                        padding: '8px 10px',
                        overflow: 'hidden',
                      }}>
                        <iframe
                          src={embedFormSrc}
                          title={nextStepLabel || '진행 정보 작성'}
                          width="100%"
                          height="900"
                          style={{
                            border: 0,
                            display: 'block',
                            width: '100%',
                            // 자동 높이가 실패해도 폼을 쓸 수 있게 최소 높이 확보
                            minHeight: 700,
                            background: 'transparent',
                          }}
                        />
                      </div>
                    ) : (
                      <a
                        href={nextStepUrl!}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: 'block', textAlign: 'center',
                          background: '#fff', color: '#2A5FFF',
                          padding: '14px 20px', borderRadius: 12,
                          fontSize: '0.98rem', fontWeight: 900,
                          textDecoration: 'none',
                          letterSpacing: '-0.02em',
                        }}
                      >
                        📝 {nextStepLabel || '사전 질문지 작성하러 가기'} →
                      </a>
                    )}
                  </div>

                  {/* STEP 2: 상담 일정 예약 (bookingCal 팝업 우선, 없으면 URL 링크) */}
                  {(bookingCal || bookingUrl) && (
                    <div style={{
                      background: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      borderRadius: 14,
                      padding: '20px 22px',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                        <span style={{
                          background: '#FFE082', color: '#1a1a1a',
                          width: 28, height: 28, borderRadius: '50%',
                          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                          fontWeight: 900, fontSize: '0.85rem', flexShrink: 0,
                        }}>2</span>
                        <p style={{ fontSize: '1rem', fontWeight: 800, color: '#fff' }}>
                          {bookingLabel ? bookingLabel.replace(/하러 가기$/, '') : '상담 일정 예약'}
                        </p>
                      </div>
                      <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.8)', lineHeight: 1.7, marginBottom: 14, wordBreak: 'keep-all' }}>
                        원장님 편하신 날짜·시간을 선택하시면 이메일로 Zoom 링크가 발송돼요.
                      </p>
                      {bookingCal?.inline ? (
                        // 달력을 화면에 그대로 띄운다 (팝업 없이 바로 시간 선택)
                        // Cal 임베드는 밝은 배경이라 흰 카드 위에 올려야 읽힌다
                        <div style={{
                          background: '#fff',
                          borderRadius: 12,
                          padding: '8px 10px',
                          overflow: 'hidden',
                        }}>
                          <Cal
              calOrigin="https://app.cal.com"
              embedJsUrl="https://app.cal.com/embed/embed.js"
                            namespace={bookingCal.namespace}
                            calLink={bookingCal.link}
                            config={{
                              layout: bookingCal.layout || 'month_view',
                              useSlotsViewOnSmallScreen: 'true',
                            }}
                            style={{
                              width: '100%',
                              height: '100%',
                              overflow: 'scroll',
                              minHeight: 560,
                            }}
                          />
                        </div>
                      ) : bookingCal ? (
                        <button
                          type="button"
                          data-cal-namespace={bookingCal.namespace}
                          data-cal-link={bookingCal.link}
                          data-cal-config={JSON.stringify({
                            layout: bookingCal.layout || 'month_view',
                            useSlotsViewOnSmallScreen: 'true',
                          })}
                          style={{
                            display: 'block', width: '100%', textAlign: 'center',
                            background: '#fff', color: '#2A5FFF',
                            padding: '14px 20px', borderRadius: 12,
                            fontSize: '0.98rem', fontWeight: 900,
                            border: 'none', cursor: 'pointer',
                            letterSpacing: '-0.02em', fontFamily: 'inherit',
                          }}
                        >
                          📅 {bookingLabel || '상담 일정 예약하러 가기'} →
                        </button>
                      ) : bookingUrl ? (
                        <a
                          href={bookingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: 'block', textAlign: 'center',
                            background: '#fff', color: '#2A5FFF',
                            padding: '14px 20px', borderRadius: 12,
                            fontSize: '0.98rem', fontWeight: 900,
                            textDecoration: 'none',
                            letterSpacing: '-0.02em',
                          }}
                        >
                          📅 {bookingLabel || '상담 일정 예약하러 가기'} →
                        </a>
                      ) : null}
                    </div>
                  )}

                  <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.7)', marginTop: 20, lineHeight: 1.6, textAlign: 'center' }}>
                    {isSeminar ? '※ 설문 마지막의 제출 버튼까지 눌러주세요.' : '※ 안내된 단계를 완료해주셔야 진행 준비가 끝나요.'}
                  </p>
                  <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.62)', marginTop: 10, lineHeight: 1.7, textAlign: 'center', wordBreak: 'keep-all' }}>
                    지금 다 못 하셔도 괜찮아요. {isSeminar ? '결제할 때 로그인한 계정으로 들어오시면' : '결제하신 이메일과 같은 계정으로 로그인하시면'}{' '}
                    <Link href="/my-courses" style={{ color: '#FFE082', fontWeight: 800, textDecoration: 'underline' }}>내 강의실</Link>
                    에서 이어서 하실 수 있습니다.
                  </p>

                  {/* 상담 완료 후 후기 남기기 안내 */}
                  {productName?.includes('클래스') && (
                    <div style={{ marginTop: 20, paddingTop: 20, borderTop: '1px solid rgba(255,255,255,0.15)', textAlign: 'center' }}>
                      <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.85)', lineHeight: 1.7, marginBottom: 12 }}>
                        상담 후 좋으셨다면 <strong style={{ color: '#FFE082' }}>후기 한 줄</strong> 남겨주세요 🙏
                      </p>
                      <Link href="/products/consulting/write-review" style={{
                        display: 'inline-block',
                        background: 'rgba(255,255,255,0.15)',
                        color: '#fff',
                        padding: '10px 20px',
                        borderRadius: 100,
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        textDecoration: 'none',
                        border: '1px solid rgba(255,255,255,0.25)',
                      }}>
                        ✍️ 후기 남기러 가기
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            )}

            {productType === 'service' && !nextStepUrl && (
              <div style={{ marginBottom: 32 }}>
                <div style={{
                  background: 'linear-gradient(135deg, #F5F7FF 0%, #E9EEFF 100%)',
                  border: '1px solid #C7DCFF',
                  borderRadius: 16,
                  padding: '28px 26px',
                }}>
                  <p style={{ fontSize: '0.78rem', fontWeight: 800, color: '#2A5FFF', letterSpacing: '2px', marginBottom: 12 }}>
                    📌 NEXT STEPS · 다음 단계
                  </p>
                  <h2 style={{ fontSize: '1.15rem', fontWeight: 900, color: '#1a1a1a', lineHeight: 1.6, marginBottom: 16 }}>
                    {productName} 신청 완료!
                  </h2>
                  <p style={{ fontSize: '0.92rem', color: '#333', lineHeight: 1.9, marginBottom: 20 }}>
                    원장님 신청 확인했어요.<br />
                    <strong style={{ color: '#2A5FFF' }}>24시간 이내</strong>에 원장님이 직접 카카오톡 채널로 연락드려서<br />
                    상세 요구사항을 상담해드릴게요.
                  </p>
                  <a
                    href="http://pf.kakao.com/_yCZQn"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'block', textAlign: 'center',
                      background: '#FEE500', color: '#1a1a1a',
                      padding: '16px 24px', borderRadius: 12,
                      fontSize: '1rem', fontWeight: 900,
                      textDecoration: 'none',
                    }}
                  >
                    💬 카카오톡 채널 친구 추가 →
                  </a>
                </div>
              </div>
            )}

            {productType === 'video' && videoUrl && (
              <div style={{ marginBottom: 32 }}>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: 12 }}>📺 {productName || '강의'}</h2>
                <div style={{ aspectRatio: '16/9', borderRadius: 16, overflow: 'hidden', border: '1px solid #EBEBEB' }}>
                  <iframe src={videoUrl} style={{ width: '100%', height: '100%', border: 'none' }} allow="autoplay" allowFullScreen></iframe>
                </div>
                <p style={{ fontSize: '0.85rem', color: '#888', marginTop: 12, textAlign: 'center' }}>
                  ※ 언제든 <Link href="/my-courses" style={{ color: '#2A5FFF', fontWeight: 700 }}>내 강의실</Link>에서 다시 시청하실 수 있어요.
                </p>
              </div>
            )}

            {productType === 'document' && fileUrl && fileName && (
              <div style={{ marginBottom: 32 }}>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: 12 }}>📄 {productName || '자료'}</h2>

                {videoUrl && (
                  <div style={{ marginBottom: 20 }}>
                    <p style={{ fontSize: '0.85rem', fontWeight: 700, color: '#444', marginBottom: 10 }}>📺 함께 받는 영상 가이드</p>
                    <div style={{ aspectRatio: '16/9', borderRadius: 16, overflow: 'hidden', border: '1px solid #EBEBEB', background: '#000' }}>
                      <iframe
                        src={videoUrl}
                        style={{ width: '100%', height: '100%', border: 'none' }}
                        allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
                        allowFullScreen
                      />
                    </div>
                  </div>
                )}

                <a
                  href={fileUrl}
                  download={fileName}
                  style={{
                    display: 'block', textAlign: 'center',
                    background: '#2A5FFF', color: '#fff',
                    padding: '20px 24px', borderRadius: 16,
                    fontSize: '1.05rem', fontWeight: 900,
                    textDecoration: 'none',
                  }}
                >
                  📥 {fileName} 다운로드
                  {fileSize && (
                    <span style={{ display: 'block', marginTop: 6, fontSize: '0.8rem', opacity: 0.85, fontWeight: 500 }}>
                      {fileSize}
                    </span>
                  )}
                </a>
                <p style={{ fontSize: '0.85rem', color: '#888', marginTop: 12, textAlign: 'center' }}>
                  ※ 언제든 <Link href="/my-courses" style={{ color: '#2A5FFF', fontWeight: 700 }}>내 강의실</Link>에서 다시 받으실 수 있어요.
                </p>
              </div>
            )}

            <div style={{ background: '#FAFAFA', borderRadius: 12, padding: 20, marginBottom: 24 }}>
              <p style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: 8 }}>주문 정보</p>
              <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: 4 }}>주문번호: <code style={{ fontSize: '0.85rem' }}>{preview ? `PREVIEW_${preview}_${Date.now().toString().slice(-8)}` : orderId}</code></p>
              <p style={{ fontSize: '0.85rem', color: '#666' }}>결제금액: <strong style={{ color: '#1a1a1a' }}>{(preview && PREVIEW_DATA[preview] ? PREVIEW_DATA[preview].amount : Number(amount)).toLocaleString()}원</strong></p>
            </div>

            {/* 카카오톡 채널 친구 추가 CTA */}
            <div style={{
              background: 'linear-gradient(135deg, #FFFBE6 0%, #FFF7CC 100%)',
              border: '1px solid #FFE38A',
              borderRadius: 14,
              padding: '22px 20px',
              marginBottom: 20,
              textAlign: 'center',
            }}>
              <p style={{ fontSize: '0.75rem', fontWeight: 800, color: '#7A5B00', letterSpacing: '1px', marginBottom: 8, textTransform: 'uppercase' }}>
                🎁 구매자 전용 혜택
              </p>
              <p style={{ fontSize: '1.02rem', fontWeight: 800, color: '#1a1a1a', marginBottom: 8, lineHeight: 1.5 }}>
                카카오톡 채널 친구 추가하시면<br />
                <span style={{ color: '#B91C1C' }}>신규 자료·런칭 정보</span>를 가장 먼저 받아보세요
              </p>
              <p style={{ fontSize: '0.82rem', color: '#666', marginBottom: 16, lineHeight: 1.6 }}>
                구매하신 자료에 대한 1:1 문의도 카톡으로 가능해요
              </p>
              <KakaoChannelButton size="md" fullWidth label="채널 친구 추가하기" />
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <Link href="/" style={{ flex: 1, padding: '14px', background: '#fff', border: '1px solid #EBEBEB', borderRadius: 12, fontSize: '0.95rem', fontWeight: 700, textAlign: 'center', textDecoration: 'none', color: '#1a1a1a' }}>홈으로</Link>
              <Link href="/my-courses" style={{ flex: 1, padding: '14px', background: '#2A5FFF', border: 'none', borderRadius: 12, fontSize: '0.95rem', fontWeight: 700, textAlign: 'center', textDecoration: 'none', color: '#fff' }}>내 강의실</Link>
            </div>
          </div>
        )}

        {status === 'failed' && (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <div style={{ width: 64, height: 64, background: '#FF4444', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '2rem', marginBottom: 16 }}>!</div>
            <h1 style={{ fontSize: '1.4rem', fontWeight: 900, marginBottom: 8 }}>결제 처리에 실패했습니다</h1>
            <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: 24 }}>{errorMsg}</p>
            <p style={{ fontSize: '0.85rem', color: '#888', marginBottom: 24 }}>
              결제가 완료됐는데도 이 화면이 보이면<br />카카오톡 채널로 연락 주세요.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <Link href="/products/meta-ad-class" style={{ padding: '14px 28px', background: '#1a1a1a', borderRadius: 12, color: '#fff', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 700 }}>다시 시도</Link>
              <a href="http://pf.kakao.com/_yCZQn" target="_blank" rel="noopener noreferrer" style={{ padding: '14px 28px', background: '#FEE500', borderRadius: 12, color: '#000', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 700 }}>카카오톡 문의</a>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
