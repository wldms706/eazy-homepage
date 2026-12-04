"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function PostActions({ postId }: { postId: number }) {
  const router = useRouter();
  const supabase = createClient();
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  const handleDelete = async () => {
    if (!confirm("이 글을 삭제할까요?\n삭제하면 글에 달린 댓글도 모두 사라집니다.")) return;

    setDeleting(true);
    setError("");

    const { error: deleteError } = await supabase
      .from("community_posts")
      .delete()
      .eq("id", postId);

    if (deleteError) {
      let msg = "삭제에 실패했어요.";
      if (deleteError.message) msg = `${deleteError.message}${deleteError.code ? ` (${deleteError.code})` : ""}`;
      setError(msg);
      setDeleting(false);
      return;
    }

    // 삭제 성공 → 게시판으로 이동
    router.push("/community");
    router.refresh();
  };

  return (
    <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
      <Link
        href={`/community/${postId}/edit`}
        style={{
          padding: "8px 16px",
          background: "#fff",
          color: "#1a1a1a",
          border: "1px solid #EBEBEB",
          borderRadius: 8,
          fontSize: "0.85rem",
          fontWeight: 700,
          textDecoration: "none",
        }}
      >
        ✏️ 수정
      </Link>
      <button
        type="button"
        onClick={handleDelete}
        disabled={deleting}
        style={{
          padding: "8px 16px",
          background: "#fff",
          color: "#FF4444",
          border: "1px solid #FFD0D0",
          borderRadius: 8,
          fontSize: "0.85rem",
          fontWeight: 700,
          cursor: deleting ? "wait" : "pointer",
          fontFamily: "inherit",
        }}
      >
        {deleting ? "삭제 중..." : "🗑️ 삭제"}
      </button>
      {error && (
        <p style={{ width: "100%", marginTop: 8, color: "#FF4444", fontSize: "0.85rem" }}>
          {error}
        </p>
      )}
    </div>
  );
}
