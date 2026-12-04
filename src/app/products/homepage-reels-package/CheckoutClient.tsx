"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { loadTossPayments } from '@tosspayments/tosspayments-sdk';
import { createClient } from '@/lib/supabase/client';

export default function CheckoutClient() {
  const router = useRouter();
  const [userId, setUserId] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    createClient().auth.getUser().then(({ data: { user } }) => {
      setUserId(user?.id ?? null); setEmail(user?.email ?? ''); setReady(true);
    }).catch(() => { setReady(true); setError('로그인 상태를 확인해주세요.'); });
  }, []);
  async function pay() {
    if (!userId) { router.push('/login?next=%2Fproducts%2Fhomepage-reels-package%23checkout'); return; }
    const mobile = phone.replace(/\D/g, '');
    if (name.trim().length < 2 || !/^01[0-9]{8,9}$/.test(mobile) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('성함, 휴대폰 번호, 이메일을 정확히 입력해주세요.'); return;
    }
    if (!agreed) { setError('제작 범위와 진행 방식을 확인해주세요.'); return; }
    const key = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY;
    if (!key) { setError('결제 설정을 확인 중입니다. 카톡으로 문의해주세요.'); return; }
    setBusy(true); setError('');
    try {
      const productId = 'homepage-reels-package';
      const productName = '홈페이지 + 릴스 3편 제작 패키지';
      const orderId = `ORDER_${productId}_${crypto.randomUUID()}`;
      sessionStorage.setItem('order_buyer', JSON.stringify({name:name.trim(),phone:mobile,email:email.trim(),userId,productId,productName,amount:1320000,agreed,refundTermsVersion:'homepage-reels-20261028'}));
      const toss = await loadTossPayments(key);
      await toss.payment({customerKey:userId}).requestPayment({method:'CARD',amount:{currency:'KRW',value:1320000},orderId,orderName:productName,customerName:name.trim(),customerEmail:email.trim(),customerMobilePhone:mobile,successUrl:`${window.location.origin}/payment/success`,failUrl:`${window.location.origin}/payment/fail`});
    } catch (e) {
      const message = e instanceof Error ? e.message : '결제창을 열지 못했습니다.';
      if (!message.includes('취소') && !message.includes('PAY_PROCESS_CANCELED')) setError(message);
      setBusy(false);
    }
  }
  const field = {width:'100%',padding:'14px 16px',border:'1px solid #454545',borderRadius:10,background:'#181818',color:'#fff',marginTop:8,fontSize:16};
  return <div style={{padding:'clamp(20px,5vw,36px)',background:'#111',border:'1px solid #333',borderRadius:24}}>
    <h2 style={{fontSize:26,fontWeight:800,marginBottom:24}}>신청 및 결제</h2>
    <div style={{display:'grid',gap:18}}>
      <label htmlFor="buyer-name">성함<input id="buyer-name" autoComplete="name" value={name} onChange={e=>setName(e.target.value)} style={field}/></label>
      <label htmlFor="buyer-phone">휴대폰 번호<input id="buyer-phone" type="tel" autoComplete="tel" placeholder="01012345678" value={phone} onChange={e=>setPhone(e.target.value)} style={field}/></label>
      <label htmlFor="buyer-email">이메일<input id="buyer-email" type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} style={field}/></label>
    </div>
    <p style={{color:'#bbb',fontSize:14,margin:'18px 0'}}>로그인한 계정에 제작 신청서와 메타광고 강의가 연결됩니다.</p>
    <div style={{borderTop:'1px solid #333',paddingTop:20,marginTop:24}}>
      <p>공급가 1,200,000원 + 부가세 120,000원</p>
      <p style={{fontSize:28,fontWeight:850,marginTop:8}}>총 1,320,000원</p>
    </div>
    <label style={{display:'flex',alignItems:'flex-start',gap:10,margin:'24px 0',fontSize:14,color:'#ddd',lineHeight:1.8}}>
      <input type="checkbox" checked={agreed} onChange={e=>setAgreed(e.target.checked)} style={{marginTop:6,flexShrink:0}}/>
      <span>홈페이지 원페이지·릴스 3편 제작 및 메타광고 강의 제공, 고객 촬영 자료 제공, 줌미팅 없이 신청폼과 카톡으로 진행하는 방식과 아래 제작·환불 안내를 확인했습니다.</span>
    </label>
    {error && <p role="alert" style={{color:'#ffb4b4',marginBottom:16}}>{error}</p>}
    <button onClick={pay} disabled={!ready || busy} style={{width:'100%',padding:18,border:0,borderRadius:12,background:'#2a5fff',color:'#fff',fontSize:17,fontWeight:800,cursor:busy?'wait':'pointer',opacity:(!ready || busy) ? 0.6 : 1}}>{!ready?'확인 중…':busy?'결제창 여는 중…':!userId?'로그인하고 결제하기':'1,320,000원 카드 결제하기'}</button>
    <p style={{color:'#999',fontSize:13,marginTop:12,textAlign:'center'}}>토스페이먼츠 안전결제 · 결제 후 제작 신청서 작성</p>
  </div>;
}
