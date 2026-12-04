import Link from "next/link";
import styles from "./Branding.module.css";
export default function AccessNotice({ unavailable = false }: { unavailable?: boolean }) {
 return <main className={styles.notice}>
  <span className={styles.eyebrow}>EAZY SETUP · MEMBERS</span>
  <h1>{unavailable ? "수강 정보를 확인하고 있어요" : "이지셋업 원장님을 위한 수업이에요"}</h1>
  <p>{unavailable ? "잠시 후 다시 열어주세요. 계속 연결되지 않으면 카카오톡으로 문의해주세요." : "이지셋업을 결제한 계정으로 로그인하면 수업과 워크북을 이용할 수 있어요. 등록한 계정이 맞는데 열리지 않으면 문의해주세요."}</p>
  <div className={styles.actions}><Link className={styles.primary} href="/my-courses">내 강의실 확인하기</Link><a className={styles.secondary} href="https://pf.kakao.com/_yCZQn" target="_blank" rel="noopener noreferrer">카카오톡 문의 ↗</a></div>
 </main>;
}
