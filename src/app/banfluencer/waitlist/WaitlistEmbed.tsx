'use client';
import Script from 'next/script';
export default function WaitlistEmbed() {
  return <>
    <iframe src="https://tally.so/embed/obXe81?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1" title="12월 10일 2차 세미나 대기 신청" width="100%" height="1000" style={{ border: 0, display: 'block' }} />
    <Script src="https://tally.so/widgets/embed.js" strategy="afterInteractive" />
    <p style={{ textAlign: 'center', fontSize: 14 }}><a href="https://tally.so/r/obXe81" target="_blank" rel="noopener noreferrer">폼이 보이지 않으면 새 창에서 작성하기 ↗</a></p>
  </>;
}
