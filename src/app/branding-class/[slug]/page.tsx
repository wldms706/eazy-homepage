import Link from "next/link";
import { notFound } from "next/navigation";
import { requireBrandingAccess } from "@/lib/branding-class/access";
import { BRANDING_LESSONS, getBrandingLesson } from "@/lib/branding-class/course";
import AccessNotice from "../AccessNotice";
import styles from "../Branding.module.css";
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
 const { slug } = await params;
 const lesson = getBrandingLesson(slug);
 return { title: lesson ? lesson.title + " · 우리 샵 선택 이유 만들기" : "수업을 찾을 수 없어요" };
}
export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
 const { slug } = await params;
 const access = await requireBrandingAccess("/branding-class/"+slug);
 if(access.kind !== "allowed") return <AccessNotice unavailable={access.kind === "unavailable"} />;
 const lesson = getBrandingLesson(slug);
 if(!lesson) notFound();
 const index = BRANDING_LESSONS.findIndex(l=>l.slug===slug);
 const prev=BRANDING_LESSONS[index-1], next=BRANDING_LESSONS[index+1];
 return <main className={styles.classroom}>
  <aside className={styles.sidebar}><Link href="/branding-class" className={styles.back}>← 과정 전체 보기</Link><p className={styles.eyebrow}>OUR SHOP, OUR REASON</p><nav aria-label="수업 목록">{BRANDING_LESSONS.map(l=><Link href={"/branding-class/"+l.slug} key={l.slug} aria-current={l.slug===slug?"page":undefined}><span>{l.no}</span>{l.title}</Link>)}</nav></aside>
  <article className={styles.article}>
   <header className={styles.lessonHero}><p className={styles.eyebrow}>LESSON {lesson.no} / EAZY SETUP</p><h1>{lesson.title}</h1><p>{lesson.subtitle}</p><div className={styles.lessonMeta}><span>과제 약 {lesson.time}</span><span>{index+1} / {BRANDING_LESSONS.length}</span></div></header>
   <p className={styles.intro}>{lesson.intro}</p>
   <div className={styles.takeaway}><span>오늘 남길 것</span><strong>{lesson.output}</strong></div>
   {lesson.sections.map((s,i)=><section key={s.title} className={styles.articleSection}><span className={styles.sectionNo}>0{i+1}</span><h2>{s.title}</h2><p>{s.body}</p></section>)}
   <section className={styles.example}><p className={styles.eyebrow}>WRITING EXAMPLE · 가상 사례</p><div><span>처음 답</span><p>{lesson.example.before}</p></div><div><span>구체화한 답</span><p>{lesson.example.after}</p></div><small>{lesson.example.note}</small></section>
   <section className={styles.assignment}><p className={styles.eyebrow}>YOUR TURN</p><h2>이제 원장님의 답을 써주세요.</h2><p>{lesson.task}</p><ol>{lesson.questions.map(q=><li key={q}>{q}</li>)}</ol><details><summary>막혔을 때 읽어보세요 <span>+</span></summary><p>{lesson.hint}</p></details><p className={styles.small}>과제는 담당자가 공유한 원장님 전용 노션 워크북에 작성해주세요.</p>{access.isAdmin&&<a className={styles.adminLink} href={lesson.notionUrl} target="_blank" rel="noopener noreferrer">관리자 · 노션 과제 원본 ↗</a>}</section>
   <section className={styles.lessonCheck}><h2>다음으로 가기 전</h2><ul>{lesson.check.map(c=><li key={c}><span>✓</span>{c}</li>)}</ul><p>답이 없는 곳은 확인할 질문으로 남겨두세요. 실제 고객의 말과 기록으로 돌아오면 됩니다.</p></section>
   <nav className={styles.pagination} aria-label="이전 다음 수업">{prev?<Link href={"/branding-class/"+prev.slug}><small>← 이전 수업</small><strong>{prev.title}</strong></Link>:<Link href="/branding-class"><small>← 시작 페이지</small><strong>과정 전체 보기</strong></Link>}{next?<Link href={"/branding-class/"+next.slug}><small>다음 수업 →</small><strong>{next.title}</strong></Link>:<Link href="/branding-class#workbook"><small>과정 마무리 →</small><strong>우리 샵의 기준 한 장 완성하기</strong></Link>}</nav>
  </article>
 </main>;
}
