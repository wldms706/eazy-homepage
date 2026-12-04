"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

// 로그인한 사용자가 아직 진단(온보딩)을 안 봤으면 최초 1번 /welcome 으로 안내.
// 홈페이지에서만 동작 (결제·다른 흐름 방해 안 하게).
export default function WelcomeGate() {
  const router = useRouter();

  useEffect(() => {
    let done = false;
    try {
      if (localStorage.getItem("eazy_welcomed")) return;
    } catch { return; }

    const supabase = createClient();
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (done || !user) return;
      try {
        if (localStorage.getItem("eazy_welcomed")) return;
      } catch { return; }
      router.replace("/welcome");
    });

    return () => { done = true; };
  }, [router]);

  return null;
}
