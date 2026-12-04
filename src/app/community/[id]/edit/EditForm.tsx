"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const POST_TYPES: { value: 'review' | 'homework' | 'free'; label: string; emoji: string }[] = [
  { value: 'review', label: '강의 후기', emoji: '📝' },
  { value: 'homework', label: '과제 제출', emoji: '✅' },
  { value: 'free', label: '자유 글', emoji: '💬' },
];

export default function EditForm({
  postId,
  initialTitle,
  initialContent,
  initialType,
  initialWeek,
}: {
  postId: number;
  initialTitle: string;
  initialContent: string;
  initialType: 'review' | 'homework' | 'free';
  initialWeek: number | null;
}) {
  const router = useRouter();
  const supabase = createClient();

  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);
  const [postType, setPostType] = useState<'review' | 'homework' | 'free'>(initialType);
  const [weekNo, setWeekNo] = useState<string>(initialWeek != null ? String(initialWeek) : "");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 4) { setError("제목을 4자 이상 입력해주세요."); return; }
    if (content.trim().length < 10) { setError("내용을 10자 이상 입력해주세요."); return; }

    setSubmitting(true);
    setError("");

    const weekParsed = weekNo.trim() ? Number(weekNo) : null;
    const { error: updateError } = await supabase
      .from("community_posts")
      .update({
        title: title.trim(),
        content: content.trim(),
        post_type: postType,
        week_no: weekParsed,
        updated_at: new Date().toISOString(),
      })
      .eq("id", postId);

    if (updateError) {
      let msg = "저장에 실패했어요.";
      if (updateError.message) msg = `${updateError.message}${updateError.code ? ` (${updateError.code})` : ""}`;
      setError(msg);
      setSubmitting(false);
      return;
    }

    router.push(`/community/${postId}`);
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* 글 종류 */}
      <div>
        <label style={{ display: "block", fontSize: "0.9rem", fontWeight: 700, marginBottom: 8 }}>글 종류 *</label>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {POST_TYPES.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => setPostType(t.value)}
              style={{
                padding: "10px 16px",
                background: postType === t.value ? '#1a1a1a' : '#fff',
                color: postType === t.value ? '#fff' : '#1a1a1a',
                border: `1px solid ${postType === t.value ? '#1a1a1a' : '#EBEBEB'}`,
                borderRadius: 100,
                fontSize: "0.88rem",
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              {t.emoji} {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* 주차 */}
      <div>
        <label style={{ display: "block", fontSize: "0.9rem", fontWeight: 700, marginBottom: 6 }}>
          주차 <span style={{ fontWeight: 400, color: "#888", fontSize: "0.8rem" }}>(선택)</span>
        </label>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <input
            type="number"
            min={1}
            max={52}
            value={weekNo}
            onChange={(e) => setWeekNo(e.target.value)}
            placeholder="예: 1"
            style={{ width: 100, padding: "12px 14px", border: "1px solid #EBEBEB", borderRadius: 10, fontSize: "1rem", fontFamily: "inherit" }}
          />
          <span style={{ fontSize: "0.95rem", color: "#666" }}>주차</span>
        </div>
      </div>

      {/* 제목 */}
      <div>
        <label style={{ display: "block", fontSize: "0.9rem", fontWeight: 700, marginBottom: 6 }}>제목 *</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={120}
          style={{ width: "100%", padding: "14px 16px", border: "1px solid #EBEBEB", borderRadius: 10, fontSize: "1rem", fontFamily: "inherit" }}
        />
        <p style={{ fontSize: "0.78rem", color: "#888", textAlign: "right", marginTop: 4 }}>{title.length}/120</p>
      </div>

      {/* 내용 */}
      <div>
        <label style={{ display: "block", fontSize: "0.9rem", fontWeight: 700, marginBottom: 6 }}>내용 *</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={10}
          style={{ width: "100%", padding: "14px 16px", border: "1px solid #EBEBEB", borderRadius: 10, fontSize: "1rem", fontFamily: "inherit", resize: "vertical", lineHeight: 1.7 }}
        />
        <p style={{ fontSize: "0.78rem", color: "#888", textAlign: "right", marginTop: 4 }}>{content.length}자</p>
      </div>

      {error && (
        <div style={{ padding: "12px 16px", background: "#FFF5F5", border: "1px solid #FFE0E0", borderRadius: 10, fontSize: "0.9rem", color: "#FF4444" }}>
          {error}
        </div>
      )}

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button
          type="submit"
          disabled={submitting}
          style={{
            flex: 1, minWidth: 180, padding: 18,
            background: submitting ? "#ccc" : "#2A5FFF",
            color: "#fff", border: "none", borderRadius: 12,
            fontSize: "1rem", fontWeight: 900,
            cursor: submitting ? "wait" : "pointer",
            fontFamily: "inherit",
          }}
        >
          {submitting ? "저장 중..." : "수정 완료 →"}
        </button>
        <button
          type="button"
          onClick={() => router.push(`/community/${postId}`)}
          disabled={submitting}
          style={{
            padding: "18px 24px",
            background: "#fff", color: "#1a1a1a",
            border: "1px solid #EBEBEB", borderRadius: 12,
            fontSize: "1rem", fontWeight: 700,
            cursor: "pointer", fontFamily: "inherit",
          }}
        >
          취소
        </button>
      </div>
    </form>
  );
}
