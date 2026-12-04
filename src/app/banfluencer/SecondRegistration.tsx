import { type EarlyBirdAvailability } from './SecondEarlyBird';
import CheckoutClient from './CheckoutClient';
import SurveySection from './SurveySection';
import { SECOND_SEMINAR_PRICE_NOTICE, SECOND_SEMINAR_SALES_END } from '@/lib/seminar-survey';

export default function SecondRegistration({ availability }: { availability: EarlyBirdAvailability | null }) {
  const ended = Date.now() >= new Date(SECOND_SEMINAR_SALES_END).getTime();
  return <section id="second-checkout" style={{ paddingTop: 64, scrollMarginTop: 24 }}>
    <p style={{ fontSize: 12, color: '#e8c455', letterSpacing: 2, fontWeight: 800 }}>BANFLUENCER · 2ND SEMINAR</p>
    <h2 style={{ fontSize: 'clamp(28px,6vw,38px)', fontWeight: 900, lineHeight: 1.4, margin: '14px 0 20px', letterSpacing: '-0.04em' }}>12월 10일,<br />반플루언서 2차 세미나</h2>
    <div style={{ background: 'linear-gradient(140deg,#292216,#141414)', border: '1px solid #6b592c', borderRadius: 20, padding: '26px 20px' }}>
      <p style={{ color: '#e8c455', fontSize: 14, fontWeight: 800 }}>12월 10일 2차 세미나 모집 중</p>
      <p style={{ color: '#ddd', lineHeight: 1.9, margin: '14px 0 22px' }}><strong>2026년 12월 10일(목) · 서울</strong><br />강의 시간: 낮 12시~오후 4시 (변동 가능)<br /><strong style={{ color: '#f2d578' }}>장소: 슈피겐홀</strong><br />봉은사로 446 슈피겐HQ A동 지하2층<br /><a href="https://naver.me/5NF3KxKW" target="_blank" rel="noopener noreferrer" style={{ color: '#f2d578', textDecoration: 'underline' }}>네이버 지도에서 위치 보기 ↗</a></p>
      <p style={{ fontSize: 14, color: '#c6bda9' }}>할인가</p>
      <p style={{ color: '#aaa', marginTop: 10 }}><del>250,000원</del> →</p>
      <p style={{ fontSize: 42, fontWeight: 900, color: '#f2d578', letterSpacing: '-0.03em', margin: '6px 0' }}>199,000<span style={{ fontSize: 18 }}>원</span></p>
      <p style={{ fontSize: 13, color: '#aaa' }}>부가세 포함</p>
      <p style={{ margin: '20px 0', padding: '16px 0', borderTop: '1px solid #ffffff22', borderBottom: '1px solid #ffffff22', lineHeight: 1.85, color: '#f0ddb0', fontSize: 15, wordBreak: 'keep-all' }}>{SECOND_SEMINAR_PRICE_NOTICE}</p>
      <p style={{ lineHeight: 1.8, color: '#ccc', fontSize: 14, marginBottom: 24 }}><strong style={{ color: '#fff' }}>12/10 2차 세미나</strong> 신청 안내입니다.<br />결제 후 2차 전용 사전 설문을 꼭 제출해주세요.</p>
      {ended ? <p>2차 온라인 결제가 마감되었습니다.</p> : !availability ? <p>좌석 확인이 지연되고 있습니다. 잠시 후 새로고침해주세요.</p> : availability.soldOut ? <p style={{ color: '#f2d578', fontWeight: 800 }}>2차 세미나 추가 모집이 마감되었습니다.</p> : <CheckoutClient second />}
    </div>
    <SurveySection second />
  </section>;
}
