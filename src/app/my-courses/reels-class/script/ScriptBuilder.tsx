'use client';
import { useState } from 'react';
import Link from 'next/link';
import { fields, type Answers, type Hook, type ScriptRow } from '@/lib/reels-script/input';
import styles from './script.module.css';
const empty = Object.fromEntries(fields.map(([key])=>[key,''])) as Answers;
export default function ScriptBuilder({ ready }: { ready: boolean }) {
  const [answers, setAnswers] = useState<Answers>(empty);
  const [hooks, setHooks] = useState<Hook[]>([]);
  const [chosen, setChosen] = useState('');
  const [rows, setRows] = useState<ScriptRow[]>([]);
  const [summary, setSummary] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [copied,setCopied]=useState(false);
  async function generate(action: 'hooks' | 'script', hook = '') {
    setBusy(true);setError('');setCopied(false);
    if(action==='hooks'){setHooks([]);setRows([]);setChosen('');setSummary('');}
    else {setRows([]);setSummary('');}
    try {
      const res=await fetch('/api/reels-script',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({answers,action,hook})});
      const data=await res.json();if(!res.ok)throw new Error(data.error || '다시 시도해 주세요.');
      if(action==='hooks')setHooks(data.hooks);else {setRows(data.rows);setSummary(data.summary);}
    }catch(e){setError(e instanceof Error?e.message:'잠시 후 다시 시도해 주세요.');}finally{setBusy(false);}
  }
  async function copy() {
    const text=rows.map(r=>`${r.time}\n자막: ${r.caption}\n화면: ${r.scene}\n멘트: ${r.narration}`).join('\n\n')+'\n\n'+summary;
    try{await navigator.clipboard.writeText(text);setCopied(true);}catch{setError('복사하지 못했어요. 대본 텍스트를 직접 선택해 복사해 주세요.');}
  }
  return <main className={styles.page}>
    <Link href="/my-courses/reels-class" className={styles.back}>← 릴스 강의실</Link>
    <p className={styles.eyebrow}>EAZY · 수강생 전용 도구</p><h1>릴스 대본 만들기</h1>
    <p className={styles.lead}>우리 고객의 고민부터 정리해 보세요.<br/>후킹 3개 중 하나를 고르면 촬영용 대본을 만들어 드려요.</p>
    {!ready&&<p className={styles.notice} role="status">AI 연결을 준비 중이에요. 아직 대본을 생성할 수 없습니다.</p>}
    <form className={styles.card} onSubmit={e=>{e.preventDefault();generate('hooks');}}>
      <h2>1. 고객과 목적 정리</h2>
      <p className={styles.hint}>고객 실명·연락처 등 개인정보는 입력하지 마세요. 입력한 내용은 대본 생성을 위해 OpenAI로 전달됩니다.</p>
      {fields.map(([key,label,placeholder],i)=><label key={key} className={styles.field} htmlFor={key}><span>{i+1}. {label}</span><textarea id={key} value={answers[key]} maxLength={1200} rows={key==='questions'?3:2} placeholder={placeholder} required disabled={busy} onChange={e=>{setAnswers({...answers,[key]:e.target.value});setHooks([]);setRows([]);setChosen('');setSummary('');}} /></label>)}
      <button disabled={!ready||busy} className={styles.primary}>{busy?'만들고 있어요…':'후킹 3개 만들기'}</button>
      <p className={styles.hint}>하루 최대 10회 생성 · 후킹 생성과 대본 생성은 각각 1회입니다. 오류·시간초과 요청도 이용 횟수에 포함될 수 있어요.</p>
    </form>
    {error&&<p role="alert" className={styles.error}>{error}</p>}
    {!!hooks.length&&<section className={styles.card}><h2>2. 후킹 선택</h2><p className={styles.hint}>셋 다 짧게 테스트해보고 반응 좋은 걸 키우세요.</p><div className={styles.hooks}>{hooks.map((h,i)=><button key={i} className={chosen===h.text?styles.selected:styles.hook} disabled={busy} onClick={()=>{setChosen(h.text);generate('script',h.text);}}><small>후킹 {i+1}</small><strong>{h.text}</strong><span>{h.reason}</span><em>{chosen===h.text&&busy?'대본 만드는 중…':'이 문장으로 대본 만들기 →'}</em></button>)}</div></section>}
    {!!rows.length&&<section className={styles.card}><div className={styles.resultHead}><h2>3. 촬영용 대본</h2><button type="button" onClick={copy}>{copied?'복사 완료':'대본 복사'}</button></div><div className={styles.tableWrap}><table><thead><tr><th>시간</th><th>자막</th><th>화면·장면</th><th>멘트</th></tr></thead><tbody>{rows.map((r,i)=><tr key={i}><td>{r.time}</td><td>{r.caption}</td><td>{r.scene}</td><td>{r.narration}</td></tr>)}</tbody></table></div><p className={styles.summary}>{summary}</p><p className={styles.hint}>AI 초안입니다. 실제 가격·사례·시술 표현을 확인하고 사용해 주세요. 결과는 자동 저장되지 않으니 복사해 보관해 주세요.</p></section>}
  </main>;
}
