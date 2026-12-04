"use client";

import { useState, useCallback, useEffect } from "react";
import { createPortal } from "react-dom";
import { createClient } from "@/lib/supabase/client";
import KakaoChannelButton from "@/components/KakaoChannelButton";
import InAppBrowserGuide from "@/components/InAppBrowserGuide";
import { isInAppBrowser } from "@/lib/in-app-browser";

const GOOGLE_SHEET_URL =
  "https://script.google.com/macros/s/AKfycbxKTOhXCvygeHrxo-x3QNgE3Zv5kFJcWw7yYue_qbh4kAgATMIhG_J5Yx_B9He0PtKp/exec";

interface LinkGateButtonProps {
  url: string;
  label: string;
  buttonText: string;
  buttonStyle?: React.CSSProperties;
  resourceLabel: string;
}

type Status = "idle" | "inAppBlocked" | "checking" | "loginRequired" | "profileRequired" | "kakaoPrompt" | "redirecting";

export function LinkGateButton({ url, label, buttonText, buttonStyle, resourceLabel }: LinkGateButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [shop, setShop] = useState("");
  const [error, setError] = useState("");
  const [socialLoading, setSocialLoading] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null);

  const supabase = createClient();

  // 모달은 카드 밖(.res-page 최상위)에 렌더 — 카드 hover transform에 갇히는 문제 차단
  useEffect(() => {
    setPortalTarget((document.querySelector(".res-page") as HTMLElement) ?? document.body);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    setError("");
  }, []);

  // 모달 열리면 배경 스크롤 잠금 — 스크롤바 폭 보정으로 화면 안 밀리게(깜빡임 방지)
  useEffect(() => {
    if (!isOpen) return;
    const scrollbarW = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPad = document.body.style.paddingRight;
    document.body.style.overflow = "hidden";
    document.body.classList.add("modal-open"); // 카드 hover transform 차단 (모달 갇힘·깜빡임 방지)
    if (scrollbarW > 0) document.body.style.paddingRight = `${scrollbarW}px`;
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPad;
      document.body.classList.remove("modal-open");
    };
  }, [isOpen]);

  const logToSheet = useCallback(
    async (logLabel: string) => {
      try {
        await fetch(GOOGLE_SHEET_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: name.trim() || "회원",
            phone: phone.trim() || "",
            shop: shop.trim() || "",
            resource: logLabel,
            date: new Date().toLocaleString("ko-KR"),
          }),
        });
      } catch {}
    },
    [name, phone, shop]
  );

  const openModal = async (e: React.MouseEvent) => {
    e.preventDefault();
    setError("");

    // 인앱 브라우저 (인스타·페이스북·카카오 등) — OAuth 로그인이 막힘
    if (isInAppBrowser()) {
      setStatus("inAppBlocked");
      setIsOpen(true);
      return;
    }

    setIsOpen(true);
    setStatus("checking");

    try {
      // getSession()은 세션 없어도 에러 안 던짐 — 신규 방문자에게 안전
      const { data: { session } } = await supabase.auth.getSession();
      const user = session?.user ?? null;

      if (!user) {
        setStatus("loginRequired");
        return;
      }

      setUserId(user.id);

      const { data: profile } = await supabase
        .from("profiles")
        .select("name, business_name, shop_phone")
        .eq("id", user.id)
        .maybeSingle();

      if (!profile || !profile.name || !profile.business_name || !profile.shop_phone) {
        setName(profile?.name || "");
        setShop(profile?.business_name || "");
        setPhone(profile?.shop_phone || "");
        setStatus("profileRequired");
        return;
      }

      // 정보 있음 → 카톡 채널 권유 → 이동
      setName(profile.name);
      setShop(profile.business_name);
      setPhone(profile.shop_phone);
      setStatus("kakaoPrompt");
    } catch (err) {
      // 진짜 예상치 못한 에러만 여기로 — 로그인 화면으로 안내
      console.error("LinkGateButton openModal error:", err);
      setStatus("loginRequired");
    }
  };

  const proceedRedirect = () => {
    // 사용자 클릭 이벤트 내에서 즉시 새 창 열기 (팝업 차단 회피)
    window.open(url, "_blank", "noopener,noreferrer");
    setStatus("redirecting");
    const buyerName = name.trim() || "회원";
    // fire-and-forget 로그
    logToSheet(`${resourceLabel} (${buyerName})`);
  };

  const handleLogin = async (provider: "kakao" | "google") => {
    setSocialLoading(true);
    setError("");
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(
          window.location.pathname
        )}`,
      },
    });
    if (error) {
      setError(provider === "kakao" ? "카카오 로그인 실패" : "Google 로그인 실패");
      setSocialLoading(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId) return;

    const koreanJamoOnly = /^[ㄱ-ㅎㅏ-ㅣ\s]+$/;
    if (name.trim().length < 2 || koreanJamoOnly.test(name.trim())) {
      setError("성함을 정확히 입력해주세요.");
      return;
    }
    const phoneClean = phone.replace(/-/g, "");
    if (!/^01[0-9]{8,9}$/.test(phoneClean)) {
      setError("휴대폰 번호 11자리를 입력해주세요.");
      return;
    }
    if (shop.trim().length < 2 || koreanJamoOnly.test(shop.trim())) {
      setError("샵 상호명을 정확히 입력해주세요.");
      return;
    }

    setError("");

    try {
      await supabase.from("profiles").upsert({
        id: userId,
        name: name.trim(),
        business_name: shop.trim(),
        shop_phone: phoneClean,
      });
    } catch (err) {
      console.error(err);
    }

    // 카톡 채널 권유 → 이동
    setStatus("kakaoPrompt");
  };

  return (
    <>
      <button type="button" onClick={openModal} className="resource-btn" style={{ ...buttonStyle, border: "none", cursor: "pointer", fontFamily: "inherit" }}>
        {buttonText}
      </button>

      {isOpen && portalTarget && createPortal(
        <div
          className="modal-overlay active"
          onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
        >
          <div className="modal">
            <button type="button" className="modal-close" onClick={closeModal}>&times;</button>

            {status === "inAppBlocked" && (
              <InAppBrowserGuide onClose={closeModal} />
            )}

            {status === "checking" && (
              <div style={{ padding: 20, textAlign: "center" }}>
                <p style={{ fontSize: "0.95rem", color: "#666" }}>확인 중...</p>
              </div>
            )}

            {status === "loginRequired" && (
              <>
                <h3>{label}</h3>
                <p>간편 로그인 후 한 번만 정보를 입력하면<br />모든 자료를 받으실 수 있어요.</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 16 }}>
                  <button type="button" onClick={() => handleLogin("kakao")} disabled={socialLoading} style={{ padding: "14px", background: "#FEE500", color: "#000", border: "none", borderRadius: 12, fontWeight: 700, fontSize: "0.95rem", cursor: "pointer", fontFamily: "inherit" }}>
                    {socialLoading ? "로그인 중..." : "카카오로 시작하기"}
                  </button>
                  <button type="button" onClick={() => handleLogin("google")} disabled={socialLoading} style={{ padding: "14px", background: "#fff", color: "#000", border: "1.5px solid #EBEBEB", borderRadius: 12, fontWeight: 700, fontSize: "0.95rem", cursor: "pointer", fontFamily: "inherit" }}>
                    Google로 시작하기
                  </button>
                </div>
                {error && <p style={{ marginTop: 12, fontSize: "0.85rem", color: "#FF4444" }}>{error}</p>}
              </>
            )}

            {status === "profileRequired" && (
              <>
                <h3>마지막 단계!</h3>
                <p>한 번만 입력하시면<br />다음부터는 바로 이용할 수 있어요.</p>
                <form onSubmit={handleSaveProfile}>
                  <input type="text" placeholder="원장님 성함" required minLength={2} value={name} onChange={(e) => setName(e.target.value)} />
                  <input type="tel" placeholder="연락처 (01012345678)" required pattern="[0-9\-]{11,13}" minLength={11} value={phone} onChange={(e) => setPhone(e.target.value)} />
                  <input type="text" placeholder="샵 상호명" required minLength={2} value={shop} onChange={(e) => setShop(e.target.value)} />
                  {error && <p style={{ fontSize: "0.85rem", color: "#FF4444", marginTop: 4 }}>{error}</p>}
                  <button type="submit" className="modal-submit">저장하고 자료 보러 가기</button>
                </form>
                <p className="modal-note">입력하신 정보는 자료 발송 및 안내 외 다른 용도로 사용되지 않습니다.</p>
              </>
            )}

            {status === "kakaoPrompt" && (
              <div style={{ padding: "8px 4px", textAlign: "center" }}>
                <div style={{ fontSize: 38, marginBottom: 6 }}>💛</div>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 900, marginBottom: 6 }}>
                  잠깐만요! 카톡 채널 친구신가요?
                </h3>
                <p style={{ fontSize: "0.88rem", color: "#666", lineHeight: 1.7, marginBottom: 18 }}>
                  매주 새 자료·런칭 정보를 카톡으로 받아보세요.<br />
                  매장 운영 고민 <strong style={{ color: "#1a1a1a" }}>1:1 문의</strong>도 환영해요!
                </p>

                <KakaoChannelButton size="lg" fullWidth label="카카오톡 채널 친구 추가" />

                <button
                  type="button"
                  onClick={proceedRedirect}
                  style={{
                    marginTop: 14, width: "100%",
                    padding: "12px", background: "#1a1a1a",
                    color: "#fff", border: "none", borderRadius: 12,
                    fontSize: "0.92rem", fontWeight: 700,
                    cursor: "pointer", fontFamily: "inherit",
                  }}
                >
                  ▶ {label}로 이동하기
                </button>

                <p style={{ fontSize: "0.75rem", color: "#aaa", marginTop: 10, lineHeight: 1.6 }}>
                  친구 추가는 선택이에요. 어떤 버튼을 누르셔도 자료는 받으실 수 있어요.
                </p>
              </div>
            )}

            {status === "redirecting" && (
              <div style={{ padding: "12px 4px", textAlign: "center" }}>
                <div style={{ fontSize: 38, marginBottom: 8 }}>✅</div>
                <p style={{ fontSize: "1.05rem", fontWeight: 800, marginBottom: 4 }}>새 창으로 이동했어요!</p>
                <p style={{ fontSize: "0.82rem", color: "#888", marginBottom: 18 }}>{label}</p>
                <button
                  type="button"
                  onClick={closeModal}
                  style={{
                    background: "#1a1a1a", color: "#fff",
                    border: "none", borderRadius: 10,
                    padding: "10px 22px",
                    fontSize: "0.88rem", fontWeight: 700,
                    cursor: "pointer", fontFamily: "inherit",
                  }}
                >
                  확인
                </button>
              </div>
            )}
          </div>
        </div>,
        portalTarget
      )}
    </>
  );
}
