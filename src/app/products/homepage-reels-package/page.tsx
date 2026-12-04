import type { Metadata } from 'next';
import Link from 'next/link';
import CheckoutClient from './CheckoutClient';
export const metadata: Metadata = {title:'홈페이지 + 릴스 3편 제작 패키지 | 찐이지 EAZY',description:'홈페이지 원페이지와 릴스 3편을 제작하고 메타광고 강의까지. 132만원(부가세 포함), 신청폼과 카톡으로 진행합니다.'};
const included = [
  ['01','우리 샵을 한눈에, 홈페이지','샵 소개부터 시술·가격, 후기, 위치와 예약 연결까지. 모바일에서 보기 좋은 원페이지 홈페이지를 만듭니다.'],
  ['02','광고에 사용할 릴스, 딱 3편','보내주신 사진과 영상으로 시술과 샵의 강점이 드러나는 세로 영상 3편을 기획·편집합니다.'],
  ['03','직접 시작하는 메타광고','기존 메타광고 강의 수강 권한을 제공합니다. 결제 후 나의 강의실에서 바로 확인하세요.'],
];
export default function Page(){return <main style={{background:'#080808',color:'#fff',minHeight:'100vh',wordBreak:'keep-all',lineHeight:1.8}}>
  <nav style={{maxWidth:1080,margin:'0 auto',padding:'22px 24px',display:'flex',justifyContent:'space-between'}}><Link href="/" style={{fontSize:24,fontWeight:900}}>EAZY.</Link><Link href="/my-courses" style={{color:'#bbb'}}>나의 강의실 ↗</Link></nav>
  <div style={{maxWidth:1000,margin:'0 auto',padding:'48px 24px 100px'}}>
    <header style={{padding:'28px 0 70px'}}>
      <p style={{color:'#9eb4ff',letterSpacing:3,fontSize:13,fontWeight:700}}>HOMEPAGE + REELS</p>
      <h1 style={{fontSize:'clamp(36px,6vw,68px)',fontWeight:900,lineHeight:1.2,letterSpacing:'-.045em',margin:'22px 0'}}>우리 샵을 소개할 공간,<br/>관심을 끌 영상 3편.</h1>
      <p style={{fontSize:19,color:'#bbb',maxWidth:650}}>홈페이지와 릴스 제작은 맡기고,<br/>메타광고는 강의를 보며 직접 시작하세요.</p>
      <p style={{marginTop:28,fontSize:30,fontWeight:850}}>120만원 <span style={{fontSize:15,color:'#aaa',fontWeight:400}}>부가세 별도 · 총 132만원</span></p>
      <a href="#checkout" style={{display:'inline-block',padding:'15px 26px',marginTop:24,borderRadius:12,background:'#2a5fff',fontWeight:800}}>패키지 신청하기 ↓</a>
      <p style={{fontSize:14,color:'#999',marginTop:16}}>1:1 줌미팅 없이 · 제작 신청폼과 카톡으로 진행</p>
    </header>
    <section aria-label="제공 내용" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,260px),1fr))',gap:16}}>
      {included.map(([n,title,body])=><article key={n} style={{background:'#141414',border:'1px solid #2b2b2b',borderRadius:20,padding:28}}><span style={{color:'#8aa5ff',fontSize:14}}>{n}</span><h2 style={{fontSize:23,fontWeight:800,lineHeight:1.4,margin:'18px 0'}}>{title}</h2><p style={{color:'#bdbdbd',fontSize:15}}>{body}</p></article>)}
    </section>
    <section style={{padding:'64px 0'}}><h2 style={{fontSize:30,fontWeight:850,marginBottom:22}}>결제 후, 이렇게 진행돼요.</h2>
      <ol style={{paddingLeft:24,color:'#ddd',display:'grid',gap:14}}><li>132만원 결제 후 제작 신청서를 작성합니다.</li><li>샵 정보, 사진·영상 원본과 원하는 방향을 공유합니다.</li><li>담당자가 자료를 확인하고 카톡으로 제작 시작을 안내합니다.</li><li>자료 준비 완료 후 10영업일 이내 1차 시안을 전달합니다.</li><li>수정 사항을 취합해 홈페이지와 릴스 3편을 완성합니다.</li></ol>
    </section>
    <section style={{padding:'28px',background:'#141414',borderRadius:20,marginBottom:48}}><h2 style={{fontSize:24,fontWeight:800,marginBottom:16}}>미리 확인해주세요.</h2>
      <ul style={{paddingLeft:20,color:'#bbb',display:'grid',gap:12}}><li>촬영은 고객이 진행합니다. 시술 과정, 매장 전경, 사용 동의를 받은 전후 사진·영상을 준비해주세요.</li><li>수정은 홈페이지 1회, 릴스 각 1회 취합하여 진행합니다. 최초 기획 범위를 벗어난 추가 제작은 별도 협의합니다.</li><li>메타광고 강의 제공 상품입니다. 촬영 대행, 광고 세팅·운영 대행과 광고비는 포함되지 않습니다.</li><li>도메인·호스팅 비용 및 완료 후 관리 범위는 제작 착수 전 카톡으로 안내하고 확인 후 진행합니다.</li><li>결제·폼 제출만으로 제작을 시작하지 않습니다. 착수 전 취소는 전액 환불하며, 착수 후에는 진행된 작업과 제공된 강의를 확인해 관련 법령 및 환불 정책에 따라 처리합니다.</li></ul>
      <Link href="/refund-policy" style={{display:'inline-block',color:'#9eb4ff',marginTop:18,textDecoration:'underline'}}>환불 정책 확인하기 ↗</Link>
    </section>
    <section id="checkout" style={{maxWidth:650,margin:'0 auto',scrollMarginTop:30}}><CheckoutClient/></section>
  </div>
</main>}
