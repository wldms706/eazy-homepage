import Link from "next/link";
import { requireBrandingAccess } from "@/lib/branding-class/access";
import { BRANDING_LESSONS, BRANDING_WORKBOOK_MASTER } from "@/lib/branding-class/course";
import AccessNotice from "./AccessNotice";
import styles from "./Branding.module.css";
export const dynamic = "force-dynamic";
export default async function BrandingClassPage() {
 const access = await requireBrandingAccess("/branding-class");
 if (access.kind !== "allowed") return <AccessNotice unavailable={access.kind === "unavailable"} />;
 return <main>
  <section className={styles.hero}>
   <div><Link className={styles.back} href="/my-courses">← 내 강의실</Link><p className={styles.eyebrow}>EAZY SETUP · BRANDING WORKSHOP</p>
    <h1>우리 샵을 고를 이유,<br/><em>원장님 안에 있어요.</em></h1>
    <p className={styles.lead}>실제 고객의 이야기와 원장님의 관리 기준을 꺼내<br className={styles.desktopBreak}/> 소개 문구, 콘텐츠, 예약 경험으로 연결하는 시간.</p>
    <div className={styles.actions}><Link className={styles.primary} href="/branding-class/start">첫 수업 시작하기 <span>↗</span></Link><a className={styles.secondary} href="#curriculum">과정 살펴보기 ↓</a></div>
    <p className={styles.small}>시작 진단 + 실전 수업 6개 · 읽고 직접 쓰는 과정 · 노션 워크북</p>
   </div>
   <div className={styles.cover} aria-label="고객 이야기에서 우리 샵의 기준으로 이어지는 워크북 표지">
    <div className={styles.coverTop}><span>EAZY. / WORKBOOK</span><span>01—06</span></div>
    <p className={styles.coverTitle}>잘하는 일을<br/>알아보게<br/><i>만드는 일.</i></p>
    <div className={styles.note}><span>오늘의 질문</span><p>그 고객은 왜<br/>우리 샵을 골랐을까요?</p><div className={styles.noteLine}/><div className={styles.noteLine}/></div>
    <div className={styles.coverBottom}><span>YOUR SHOP, YOUR REASON.</span><span>✳</span></div>
   </div>
  </section>
  <section className={styles.bridge}><p>“꼼꼼하고, 친절하고, 잘해요.”</p><h2>그 말 뒤에 있는 <em>진짜 장면</em>을 찾아요.</h2><p>고객이 물었던 질문, 원장님이 다르게 제안한 이유, 기억에 남은 방문 경험.<br/>매일 해온 일을 꺼내놓으면 우리 샵에서 전할 이야기가 보이기 시작해요.</p></section>
  <section id="curriculum" className={styles.curriculum}>
    <div className={styles.sectionHead}><div><p className={styles.eyebrow}>THE PROCESS</p><h2>하나씩 쓰고,<br/>실제로 바꿔보세요.</h2></div><p>각 수업의 끝에서 과제 하나를 남겨요.<br/>막히는 질문은 확인할 일로 표시해도 괜찮아요.</p></div>
    <div className={styles.lessonList}>{BRANDING_LESSONS.map(l=><Link key={l.slug} href={"/branding-class/"+l.slug} className={styles.lessonRow}><span className={styles.lessonNumber}>{l.no}</span><div><h3>{l.title}</h3><p>{l.subtitle}</p><small>남길 결과 · {l.output}</small></div><span className={styles.rowEnd}><span>{l.time}</span>↗</span></Link>)}</div>
  </section>
  <section className={styles.workbook} id="workbook">
    <div><p className={styles.eyebrow}>READ → WRITE → APPLY</p><h2>답변이 쌓이면,<br/>우리 샵의 기준 한 장.</h2><p>고객 상황, 관리 기준, 선택 이유와 증거를 한곳에 모으세요.<br/>그 자료로 소개 문구와 촬영할 이야기를 정리합니다.</p><p className={styles.small}>담당자가 공유한 원장님 전용 노션 워크북에서 작성해주세요.<br/>완성한 과제는 담당자에게 공유해 검토를 요청해주세요.</p>{access.isAdmin && <a className={styles.adminLink} href={BRANDING_WORKBOOK_MASTER} target="_blank" rel="noopener noreferrer">관리자 · 노션 원본 마스터 열기 ↗</a>}</div>
    <div className={styles.previewSheet}><p>OUR SHOP / ONE PAGE</p>{["원하는 운영 모습","고객이 예약한 순간","지키는 관리 기준","선택할 이유와 증거","고객에게 전할 한 문장","이번에 바꿀 한 가지"].map((s,i)=><div key={s}><span>0{i+1}</span><strong>{s}</strong><div/></div>)}<small>원장님의 실제 경험으로 채워주세요.</small></div>
  </section>
  <section className={styles.faq}><p className={styles.eyebrow}>BEFORE YOU START</p><h2>시작하기 전에</h2>{[
   ["브랜딩을 처음 해도 괜찮나요?","고객을 만나며 이미 쌓아온 경험에서 시작해요. 전문 용어를 알아야 하거나 글을 잘 써야 하는 과제가 아니에요. 짧게 쓰고 모르는 것은 미확인으로 남겨주세요."],
   ["노션을 꼭 써야 하나요?","담당자가 공유한 원장님 전용 노션 워크북에 작성해주세요. 노션 사용이 어렵다면 담당자에게 작성 방법을 문의해주세요."],
   ["작성하면 자동으로 제출되나요?","아니요. 워크북은 원장님 개인 공간에 저장됩니다. 검토가 필요하면 담당자에게 작성한 페이지를 공유하고 열람 권한을 확인해주세요. 진행 일정과 피드백 범위는 개별 안내를 따라주세요."],
   ["고객 사진과 대화를 그대로 넣어도 되나요?","고객은 A·B·C로 기록하고 불필요한 개인정보는 제외해주세요. 사진과 상담 내용을 콘텐츠에 공개하기 전에는 동의와 공개 범위를 확인합니다."],
   ["완성하면 어떤 결과가 남나요?","우리 샵의 고객 상황과 관리 기준, 선택 이유와 증거, 콘텐츠 기획과 접점별 수정안을 정리합니다. 실제 적용 후에는 문의 내용과 예약 기록, 사용 시간을 보며 다음 실행을 정해요."]
  ].map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</section>
 </main>;
}
