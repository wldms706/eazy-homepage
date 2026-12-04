"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function CommentItem({
  commentId,
  initialContent,
  author,
  authorIsAdmin,
  timeText,
  canEdit,
}: {
  commentId: number;
  initialContent: string;
  author: string;
  authorIsAdmin: boolean;
  timeText: string;
  canEdit: boolean;
}) {
  const router = useRouter();
  const supabase = createClient();
  const [editing, setEditing] = useState(false);
  const [content, setContent] = useState(initialContent);
  const [draft, setDraft] = useState(initialContent);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const handleSave = async () => {
    if (draft.trim().length < 2) { setError("댓글을 2자 이상 입력해주세요."); return; }
    setBusy(true);
    setError("");

    const { error: updateError } = await supabase
      .from("community_comments")
      .update({ content: draft.trim() })
      .eq("id", commentId);

    if (updateError) {
      setError(`${updateError.message}${updateError.code ? ` (${updateError.code})` : ""}`);
      setBusy(false);
      return;
    }

    setContent(draft.trim());
    setEditing(false);
    setBusy(false);
    router.refresh();
  };

  const handleDelete = async () => {
    if (!confirm("이 댓글을 삭제할까요?")) return;
    setBusy(true);
    setError("");

    const { error: deleteError } = await supabase
      .from("community_comments")
      .delete()
      .eq("id", commentId);

    if (deleteError) {
      setError(`${deleteError.message}${deleteError.code ? ` (${deleteError.code})` : ""}`);
      setBusy(false);
      return;
    }

    router.refresh();
  };

  return (
    <div
      style={{
        background: authorIsAdmin ? "#FFFBE6" : "#FAFAFA",
        border: authorIsAdmin ? "1px solid #FFE38A" : "1px solid #EFEFEF",
        borderRadius: 14, padding: "18px 20px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <strong style={{ fontSize: "0.92rem", color: "#1a1a1a" }}>{author}</strong>
          {authorIsAdmin && (
            <span style={{ background: "#1a1a1a", color: "#fff", padding: "2px 8px", borderRadius: 100, fontSize: "0.7rem", fontWeight: 800 }}>
              원장님 ✓
            </span>
          )}
          <span style={{ fontSize: "0.78rem", color: "#999" }}>· {timeText}</span>
        </div>
        {canEdit && !editing && (
          <div style={{ display: "flex", gap: 6 }}>
            <button
              type="button"
              onClick={() => { setDraft(content); setEditing(true); setError(""); }}
              disabled={busy}
              style={{
                padding: "4px 10px", background: "transparent", color: "#555",
                border: "1px solid #DDD", borderRadius: 100,
                fontSize: "0.72rem", fontWeight: 700, cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              ✏️ 수정
            </button>
            <button
              type="button"
              onClick={handleDelete}
              disabled={busy}
              style={{
                padding: "4px 10px", background: "transparent", color: "#FF4444",
                border: "1px solid #FFD0D0", borderRadius: 100,
                fontSize: "0.72rem", fontWeight: 700, cursor: busy ? "wait" : "pointer",
                fontFamily: "inherit",
              }}
            >
              🗑️ 삭제
            </button>
          </div>
        )}
      </div>

      {editing ? (
        <div>
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={4}
            style={{
              width: "100%", padding: "10px 14px",
              border: "1px solid #DDD", borderRadius: 10,
              fontSize: "0.95rem", fontFamily: "inherit",
              resize: "vertical", lineHeight: 1.7,
            }}
          />
          {error && (
            <p style={{ marginTop: 6, color: "#FF4444", fontSize: "0.82rem" }}>{error}</p>
          )}
          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
            <button
              type="button"
              onClick={handleSave}
              disabled={busy}
              style={{
                padding: "8px 18px", background: "#2A5FFF", color: "#fff",
                border: "none", borderRadius: 8,
                fontSize: "0.85rem", fontWeight: 800, cursor: busy ? "wait" : "pointer",
                fontFamily: "inherit",
              }}
            >
              {busy ? "저장 중..." : "저장"}
            </button>
            <button
              type="button"
              onClick={() => { setEditing(false); setDraft(content); setError(""); }}
              disabled={busy}
              style={{
                padding: "8px 18px", background: "#fff", color: "#555",
                border: "1px solid #DDD", borderRadius: 8,
                fontSize: "0.85rem", fontWeight: 700, cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              취소
            </button>
          </div>
        </div>
      ) : (
        <>
          <p style={{ fontSize: "0.95rem", color: "#1a1a1a", lineHeight: 1.85, whiteSpace: "pre-wrap", wordBreak: "keep-all" }}>
            {content}
          </p>
          {error && (
            <p style={{ marginTop: 6, color: "#FF4444", fontSize: "0.82rem" }}>{error}</p>
          )}
        </>
      )}
    </div>
  );
}
