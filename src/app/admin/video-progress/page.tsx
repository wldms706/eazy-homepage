import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { isAdminEmail } from "@/lib/admin";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "강의 시청 진도 관리 | EAZY Admin",
  robots: { index: false, follow: false },
};

type Row = {
  user_id: string;
  video_url: string;
  course_id: string | null;
  label: string | null;
  percent: number;
  seconds: number;
  duration: number;
  updated_at: string;
};

function fmtTime(sec: number) {
  const s = Math.round(sec);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, "0")}`;
}

export default async function AdminVideoProgressPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || !isAdminEmail(user.email)) {
    redirect("/login?next=/admin/video-progress");
  }

  const admin = createAdminClient();
  const { data: rows, error } = await admin
    .from("video_progress")
    .select("user_id, video_url, course_id, label, percent, seconds, duration, updated_at")
    .order("updated_at", { ascending: false });

  // 아직 테이블이 없으면 안내
  if (error) {
    return (
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "60px 24px", fontFamily: "sans-serif" }}>
        <h1 style={{ fontSize: "1.4rem", fontWeight: 900, marginBottom: 16 }}>강의 시청 진도 관리</h1>
        <div style={{ background: "#FFF5F5", border: "1px solid #FFD0D0", borderRadius: 12, padding: 20, color: "#B91C1C", lineHeight: 1.7 }}>
          아직 <code>video_progress</code> 테이블이 없어요. Supabase SQL 편집기에서 테이블을 먼저 만들어주세요.<br />
          <span style={{ fontSize: "0.85rem", color: "#888" }}>({error.message})</span>
        </div>
      </div>
    );
  }

  // 구매자 이름/이메일 매핑 (orders 기준)
  const { data: orders } = await admin
    .from("orders")
    .select("user_id, buyer_name, buyer_email")
    .eq("status", "paid");
  const nameMap = new Map<string, { name: string; email: string }>();
  for (const o of orders || []) {
    if (o.user_id && !nameMap.has(o.user_id)) {
      nameMap.set(o.user_id, { name: o.buyer_name || "", email: o.buyer_email || "" });
    }
  }

  // 사용자별 그룹핑
  const byUser = new Map<string, Row[]>();
  for (const r of (rows as Row[]) || []) {
    if (!byUser.has(r.user_id)) byUser.set(r.user_id, []);
    byUser.get(r.user_id)!.push(r);
  }

  const barColor = (p: number) => (p >= 90 ? "#16A34A" : p >= 40 ? "#2A5FFF" : "#F59E0B");

  return (
    <div style={{ background: "#F5F5F5", minHeight: "100vh", padding: "40px 24px", fontFamily: "var(--font-noto-sans-kr), sans-serif" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <h1 style={{ fontSize: "1.6rem", fontWeight: 900, marginBottom: 8 }}>강의 시청 진도</h1>
        <p style={{ fontSize: "0.9rem", color: "#666", marginBottom: 24 }}>
          시청 기록이 있는 회원 {byUser.size}명 · 초록=완강(90%↑), 파랑=진행, 노랑=초반
        </p>

        {byUser.size === 0 && (
          <div style={{ background: "#fff", borderRadius: 12, padding: 24, color: "#888" }}>
            아직 시청 기록이 없어요. 회원이 강의를 재생하면 여기에 진도가 쌓여요.
          </div>
        )}

        <div style={{ display: "grid", gap: 16 }}>
          {Array.from(byUser.entries()).map(([uid, list]) => {
            const info = nameMap.get(uid);
            return (
              <div key={uid} style={{ background: "#fff", borderRadius: 14, padding: "20px 22px", border: "1px solid #EBEBEB" }}>
                <div style={{ marginBottom: 14 }}>
                  <p style={{ fontSize: "1.05rem", fontWeight: 900, color: "#1a1a1a" }}>{info?.name || "(이름없음)"}</p>
                  <p style={{ fontSize: "0.8rem", color: "#999" }}>{info?.email || uid.slice(0, 8)}</p>
                </div>
                <div style={{ display: "grid", gap: 10 }}>
                  {list.map((r, i) => (
                    <div key={i}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 4, gap: 10, flexWrap: "wrap" }}>
                        <span style={{ fontSize: "0.88rem", fontWeight: 700, color: "#333" }}>
                          {r.course_id ? <span style={{ color: "#999", fontWeight: 600 }}>[{r.course_id}] </span> : null}
                          {r.label || r.video_url.slice(-12)}
                        </span>
                        <span style={{ fontSize: "0.82rem", fontWeight: 800, color: barColor(r.percent) }}>
                          {r.percent}% <span style={{ color: "#bbb", fontWeight: 500 }}>({fmtTime(r.seconds)}/{fmtTime(r.duration)})</span>
                        </span>
                      </div>
                      <div style={{ height: 8, background: "#F0F0F0", borderRadius: 100, overflow: "hidden" }}>
                        <div style={{ width: `${r.percent}%`, height: "100%", background: barColor(r.percent), borderRadius: 100 }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
