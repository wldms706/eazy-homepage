"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const POST_TYPES: { value: 'review' | 'homework' | 'free'; label: string; emoji: string }[] = [
  { value: 'review', label: '강의 후기', emoji: '📝' },
  { value: 'homework', label: '과제 제출', emoji: '✅' },
  { value: 'free', label: '자유 글', emoji: '💬' },
];

const MAX_FILES = 5;
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const BUCKET = 'community-attachments';

function isImage(filename: string): boolean {
  return /\.(png|jpe?g|webp|gif)$/i.test(filename);
}

export default function WriteForm({
  initialWeek = null,
  initialType = 'review',
}: {
  initialWeek?: number | null;
  initialType?: 'review' | 'homework' | 'free';
}) {
  const router = useRouter();
  const supabase = createClient();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [postType, setPostType] = useState<'review' | 'homework' | 'free'>(initialType);
  const [weekNo, setWeekNo] = useState<string>(initialWeek != null ? String(initialWeek) : "");
  const [files, setFiles] = useState<File[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const chosen = Array.from(e.target.files ?? []);
    if (chosen.length === 0) return;
    setError("");

    const next = [...files];
    for (const f of chosen) {
      if (next.length >= MAX_FILES) {
        setError(`파일은 최대 ${MAX_FILES}개까지 첨부할 수 있어요.`);
        break;
      }
      if (f.size > MAX_FILE_SIZE) {
        setError(`"${f.name}"이 너무 커요 (10MB 이하).`);
        continue;
      }
      next.push(f);
    }
    setFiles(next);
    e.target.value = ''; // 같은 파일 다시 선택 가능하도록
  };

  const removeFile = (idx: number) => {
    setFiles(files.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 4) { setError("제목을 4자 이상 입력해주세요."); return; }
    if (content.trim().length < 10) { setError("내용을 10자 이상 입력해주세요."); return; }

    setSubmitting(true);
    setError("");

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      router.push("/login?next=/community/write");
      return;
    }

    // 1) 파일 업로드 (있으면)
    const attachmentUrls: string[] = [];
    if (files.length > 0) {
      const timestamp = Date.now();
      for (let i = 0; i < files.length; i++) {
        const f = files[i];
        const safeName = f.name.replace(/[^\w.\-가-힣]/g, '_');
        const path = `${user.id}/${timestamp}-${i}-${safeName}`;
        const { error: upErr } = await supabase.storage.from(BUCKET).upload(path, f, { upsert: false });
        if (upErr) {
          setError(`파일 업로드 실패: ${upErr.message}`);
          setSubmitting(false);
          return;
        }
        const { data: { publicUrl } } = supabase.storage.from(BUCKET).getPublicUrl(path);
        attachmentUrls.push(publicUrl);
      }
    }

    // 2) DB 저장
    const weekParsed = weekNo.trim() ? Number(weekNo) : null;
    const { data, error: insertError } = await supabase
      .from("community_posts")
      .insert({
        user_id: user.id,
        title: title.trim(),
        content: content.trim(),
        status: "open",
        post_type: postType,
        week_no: weekParsed,
        attachment_urls: attachmentUrls,
      })
      .select("id")
      .single();

    if (insertError || !data) {
      let msg = "저장에 실패했어요.";
      if (insertError) {
        msg = `${insertError.message}${insertError.code ? ` (${insertError.code})` : ""}`;
      }
      setError(msg);
      setSubmitting(false);
      return;
    }

    router.push(`/community/${data.id}`);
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
          placeholder="예) 메타광고 강의 듣고 첫 광고 돌려본 후기!"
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
          placeholder="강의 듣기 전 상황 → 들으면서 시도한 것 → 결과/변화 순으로 적어주시면 좋아요. 솔직하게 써주세요!"
          rows={10}
          style={{ width: "100%", padding: "14px 16px", border: "1px solid #EBEBEB", borderRadius: 10, fontSize: "1rem", fontFamily: "inherit", resize: "vertical", lineHeight: 1.7 }}
        />
        <p style={{ fontSize: "0.78rem", color: "#888", textAlign: "right", marginTop: 4 }}>{content.length}자</p>
      </div>

      {/* 파일 첨부 */}
      <div>
        <label style={{ display: "block", fontSize: "0.9rem", fontWeight: 700, marginBottom: 6 }}>
          파일 첨부 <span style={{ fontWeight: 400, color: "#888", fontSize: "0.8rem" }}>(이미지·PDF·XMind·PPT·HWP 등 · 최대 {MAX_FILES}개 · 1개당 10MB)</span>
        </label>

        {files.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 10 }}>
            {files.map((f, i) => (
              <div
                key={i}
                style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "10px 14px", background: "#FAFAFA",
                  border: "1px solid #EFEFEF", borderRadius: 10,
                  fontSize: "0.88rem",
                }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
                  <span>{isImage(f.name) ? '🖼️' : '📎'}</span>
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.name}</span>
                  <span style={{ color: "#888", fontSize: "0.78rem", whiteSpace: "nowrap" }}>{(f.size / 1024).toFixed(0)}KB</span>
                </span>
                <button
                  type="button"
                  onClick={() => removeFile(i)}
                  style={{ background: "none", border: "none", color: "#FF4444", fontSize: "0.85rem", cursor: "pointer", fontWeight: 700 }}
                >
                  제거
                </button>
              </div>
            ))}
          </div>
        )}

        {files.length < MAX_FILES && (
          <label
            style={{
              display: "inline-block",
              padding: "12px 20px",
              border: "1px dashed #aaa",
              borderRadius: 10,
              cursor: "pointer",
              fontSize: "0.9rem",
              color: "#444",
            }}
          >
            📎 파일 선택 ({files.length}/{MAX_FILES})
            <input
              type="file"
              multiple
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
          </label>
        )}
      </div>

      {error && (
        <div style={{ padding: "12px 16px", background: "#FFF5F5", border: "1px solid #FFE0E0", borderRadius: 10, fontSize: "0.9rem", color: "#FF4444" }}>
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        style={{
          padding: 18,
          background: submitting ? "#ccc" : "#2A5FFF",
          color: "#fff",
          border: "none",
          borderRadius: 12,
          fontSize: "1rem",
          fontWeight: 900,
          cursor: submitting ? "wait" : "pointer",
          fontFamily: "inherit",
        }}
      >
        {submitting ? (files.length > 0 ? "업로드 중..." : "올리는 중...") : "올리기 →"}
      </button>
    </form>
  );
}
