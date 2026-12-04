"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function CommentForm({
  postId,
  isAdmin,
}: {
  postId: number;
  isAdmin: boolean;
  postOwnerUserId: string | null;
}) {
  const router = useRouter();
  const supabase = createClient();

  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim().length < 2) { setError("댓글을 2자 이상 입력해주세요."); return; }

    setSubmitting(true);
    setError("");

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      router.push(`/login?next=/community/${postId}`);
      return;
    }

    const { error: insertError } = await supabase
      .from("community_comments")
      .insert({
        post_id: postId,
        user_id: user.id,
        content: content.trim(),
        is_admin: isAdmin,
      });

    if (insertError) {
      let msg = "저장에 실패했어요.";
      if (insertError.message) msg = `${insertError.message}${insertError.code ? ` (${insertError.code})` : ""}`;
      setError(msg);
      setSubmitting(false);
      return;
    }

    setContent("");
    setSubmitting(false);
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <label style={{ fontSize: "0.9rem", fontWeight: 700 }}>
        댓글 작성
        {isAdmin && <span style={{ marginLeft: 8, fontSize: "0.72rem", background: "#1a1a1a", color: "#fff", padding: "2px 8px", borderRadius: 100, fontWeight: 800 }}>원장님 ✓</span>}
      </label>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder={isAdmin ? "후기 남겨주신 원장님께 한마디 남겨주세요." : "응원·공감의 한마디를 남겨주세요."}
        rows={5}
        style={{ width: "100%", padding: "14px 16px", border: "1px solid #EBEBEB", borderRadius: 10, fontSize: "0.95rem", fontFamily: "inherit", resize: "vertical", lineHeight: 1.7 }}
      />
      {error && (
        <div style={{ padding: "10px 14px", background: "#FFF5F5", border: "1px solid #FFE0E0", borderRadius: 10, fontSize: "0.88rem", color: "#FF4444" }}>
          {error}
        </div>
      )}
      <button
        type="submit"
        disabled={submitting}
        style={{
          padding: "14px",
          background: submitting ? "#ccc" : "#1a1a1a",
          color: "#fff",
          border: "none",
          borderRadius: 10,
          fontSize: "0.95rem",
          fontWeight: 800,
          cursor: submitting ? "wait" : "pointer",
          fontFamily: "inherit",
          alignSelf: "flex-end",
          minWidth: 140,
        }}
      >
        {submitting ? "올리는 중..." : "댓글 남기기 →"}
      </button>
    </form>
  );
}
