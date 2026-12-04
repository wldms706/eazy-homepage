"use client";

import { useState, useCallback, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import KakaoChannelButton from "@/components/KakaoChannelButton";
import InAppBrowserGuide from "@/components/InAppBrowserGuide";
import { isInAppBrowser } from "@/lib/in-app-browser";

const GOOGLE_SHEET_URL =
  "https://script.google.com/macros/s/AKfycbxKTOhXCvygeHrxo-x3QNgE3Zv5kFJcWw7yYue_qbh4kAgATMIhG_J5Yx_B9He0PtKp/exec";

interface DownloadButtonProps {
  file: string;
  fileName: string;
  title: string;
}

type Status = "idle" | "inAppBlocked" | "loginRequired" | "profileRequired" | "kakaoPrompt" | "downloading";

export function DownloadButton({ file, fileName, title }: DownloadButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [preparing, setPreparing] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [shop, setShop] = useState("");
  const [privacyAgreed, setPrivacyAgreed] = useState(false);
  const [marketingAgreed, setMarketingAgreed] = useState(false);
  const [error, setError] = useState("");
  const [socialLoading, setSocialLoading] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null);

  const supabase = createClient();

  // 모달은 카드 밖(.res-page 최상위)에 렌더한다.
  // 카드 안에 두면 카드 hover transform이 position:fixed의 기준 박스가 돼서
  // 모달이 카드 크기로 갇히고 hover가 붙었다 떨어졌다 하며 화면이 지지직거림.
  useEffect(() => {
    setPortalTarget((document.querySelector(".res-page") as HTMLElement) ?? document.body);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    setError("");
  }, []);

  // 모달 열리면 배경 스크롤 잠금 — 스크롤바 폭만큼 padding 보정해서 화면이 좌우로 안 밀리게(깜빡임 방지)
  // body.modal-open — 카드 hover transform을 끄기 위한 플래그.
  // (카드에 transform이 걸리면 그 카드가 position:fixed의 기준이 돼서
  //  모달이 카드 안에 갇혔다 풀렸다 반복하며 화면이 지지직거림)
  useEffect(() => {
    if (!isOpen) return;
    const scrollbarW = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPad = document.body.style.paddingRight;
    document.body.style.overflow = "hidden";
    document.body.classList.add("modal-open");
    if (scrollbarW > 0) document.body.style.paddingRight = `${scrollbarW}px`;
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPad;
      document.body.classList.remove("modal-open");
    };
  }, [isOpen]);

  const triggerDownload = useCallback(
    (resourceLabel: string) => {
      // 시트 로깅은 fire-and-forget — 다운로드를 막지 않음
      fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim() || "회원",
          phone: phone.trim() || "",
          shop: shop.trim() || "",
          resource: resourceLabel,
          date: new Date().toLocaleString("ko-KR"),
        }),
      }).catch(() => {});

      const a = document.createElement("a");
      a.href = `/images/${file}`;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    },
    [file, fileName, name, phone, shop]
  );

  const openModal = async () => {
    if (preparing) return;
    setPreparing(true);
    setError("");

    // 인앱 브라우저 (인스타·페이스북·카카오·네이버 등) — OAuth 로그인이 막힘
    if (isInAppBrowser()) {
      setStatus("inAppBlocked");
      setIsOpen(true);
      setPreparing(false);
      return;
    }

    try {
      // getSession()은 세션 없어도 에러 안 던짐 — 신규 방문자에게 안전
      const { data: { session } } = await supabase.auth.getSession();
      const user = session?.user ?? null;

      if (!user) {
        setStatus("loginRequired");
        setIsOpen(true);
        return;
      }

      setUserId(user.id);

      // .maybeSingle() — row 없어도 에러 안 던짐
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
        setIsOpen(true);
        return;
      }

      // 이미 정보 있음 → 카톡 채널 권유 → 다운로드
      setName(profile.name);
      setShop(profile.business_name);
      setPhone(profile.shop_phone);
      setStatus("kakaoPrompt");
      setIsOpen(true);
    } catch (err) {
      // 진짜 예상치 못한 에러만 여기로 — 로그인 화면으로 안내
      console.error("DownloadButton openModal error:", err);
      setStatus("loginRequired");
      setIsOpen(true);
    } finally {
      setPreparing(false);
    }
  };

  const proceedDownload = (logLabel: string) => {
    setStatus("downloading");
    triggerDownload(logLabel);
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
    if (!privacyAgreed) {
      setError("개인정보 수집·이용에 동의해주세요.");
      return;
    }
    if (!marketingAgreed) {
      setError("마케팅 정보 수신에 동의하셔야 자료를 받으실 수 있어요.");
      return;
    }

    setError("");

    try {
      const now = new Date().toISOString();
      // SQL 컬럼이 있으면 저장, 없으면 자동으로 무시됨 (best-effort)
      const payload: Record<string, unknown> = {
        id: userId,
        name: name.trim(),
        business_name: shop.trim(),
        shop_phone: phoneClean,
        privacy_agreed: true,
        marketing_agreed: true,
        privacy_agreed_at: now,
        marketing_agreed_at: now,
      };
      const { error: upsertErr } = await supabase.from("profiles").upsert(payload);
      // 새 컬럼이 아직 없으면 컬럼 없는 상태로 재시도
      if (upsertErr?.message?.includes("column")) {
        await supabase.from("profiles").upsert({
          id: userId,
          name: name.trim(),
          business_name: shop.trim(),
          shop_phone: phoneClean,
        });
      }
    } catch (err) {
      console.error(err);
    }

    // 카톡 채널 권유 → 다운로드
    setStatus("kakaoPrompt");
  };

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        disabled={preparing}
        className="resource-btn"
        style={{ border: "none", cursor: preparing ? "wait" : "pointer", fontFamily: "inherit", opacity: preparing ? 0.7 : 1 }}
      >
        {preparing ? "준비 중..." : "무료 다운로드 →"}
      </button>

      {isOpen && portalTarget && createPortal(
        <div
          className="modal-overlay active"
          onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
        >
          <div className="modal" style={{ minHeight: 200 }}>
            <button type="button" className="modal-close" onClick={closeModal}>&times;</button>

            {status === "inAppBlocked" && (
              <InAppBrowserGuide onClose={closeModal} />
            )}

            {status === "loginRequired" && (
              <>
                <h3>{title}</h3>
                <p>간편 로그인 후 한 번만 정보를 입력하면<br />모든 자료를 받으실 수 있어요.</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 16 }}>
                  <button
                    type="button"
                    onClick={() => handleLogin("kakao")}
                    disabled={socialLoading}
                    style={{ padding: "14px", background: "#FEE500", color: "#000", border: "none", borderRadius: 12, fontWeight: 700, fontSize: "0.95rem", cursor: "pointer", fontFamily: "inherit" }}
                  >
                    {socialLoading ? "로그인 중..." : "카카오로 시작하기"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLogin("google")}
                    disabled={socialLoading}
                    style={{ padding: "14px", background: "#fff", color: "#000", border: "1.5px solid #EBEBEB", borderRadius: 12, fontWeight: 700, fontSize: "0.95rem", cursor: "pointer", fontFamily: "inherit" }}
                  >
                    Google로 시작하기
                  </button>
                </div>
                {error && <p style={{ marginTop: 12, fontSize: "0.85rem", color: "#FF4444" }}>{error}</p>}
              </>
            )}

            {status === "profileRequired" && (
              <>
                <h3>마지막 단계!</h3>
                <p>한 번만 입력하시면<br />다음부터는 자동으로 다운로드돼요.</p>
                <form onSubmit={handleSaveProfile}>
                  <input
                    type="text"
                    placeholder="원장님 성함"
                    required
                    minLength={2}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <input
                    type="tel"
                    placeholder="연락처 (01012345678)"
                    required
                    pattern="[0-9\-]{11,13}"
                    minLength={11}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="샵 상호명"
                    required
                    minLength={2}
                    value={shop}
                    onChange={(e) => setShop(e.target.value)}
                  />

                  {/* 동의 항목 (필수) */}
                  <div style={{
                    background: "#FAFAFA",
                    border: "1px solid #EBEBEB",
                    borderRadius: 10,
                    padding: "14px 16px",
                    marginTop: 12,
                    marginBottom: 4,
                  }}>
                    <p style={{ fontSize: "0.72rem", fontWeight: 800, color: "#666", letterSpacing: "1px", marginBottom: 10, textTransform: "uppercase" }}>
                      📋 동의 항목 (필수)
                    </p>
                    <label style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: "0.85rem", cursor: "pointer", marginBottom: 10, lineHeight: 1.5 }}>
                      <input
                        type="checkbox"
                        checked={privacyAgreed}
                        onChange={(e) => setPrivacyAgreed(e.target.checked)}
                        style={{ marginTop: 3, accentColor: "#2A5FFF" }}
                      />
                      <span style={{ color: "#1a1a1a" }}>
                        <strong style={{ color: "#2A5FFF" }}>[필수]</strong> 개인정보 수집·이용에 동의합니다
                        <br />
                        <span style={{ fontSize: "0.75rem", color: "#888" }}>
                          성함 · 연락처 · 상호명 수집 · 자료 발송 및 서비스 안내 목적
                        </span>
                      </span>
                    </label>
                    <label style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: "0.85rem", cursor: "pointer", lineHeight: 1.5 }}>
                      <input
                        type="checkbox"
                        checked={marketingAgreed}
                        onChange={(e) => setMarketingAgreed(e.target.checked)}
                        style={{ marginTop: 3, accentColor: "#2A5FFF" }}
                      />
                      <span style={{ color: "#1a1a1a" }}>
                        <strong style={{ color: "#2A5FFF" }}>[필수]</strong> 마케팅 정보 수신에 동의합니다
                        <br />
                        <span style={{ fontSize: "0.75rem", color: "#888" }}>
                          카톡·문자·이메일로 신규 자료 · 강의 소식 · 이벤트 안내 · 수신거부 언제든 가능
                        </span>
                      </span>
                    </label>
                  </div>

                  {error && <p style={{ fontSize: "0.85rem", color: "#FF4444", marginTop: 8 }}>{error}</p>}
                  <button
                    type="submit"
                    className="modal-submit"
                    disabled={!privacyAgreed || !marketingAgreed}
                    style={{
                      opacity: (!privacyAgreed || !marketingAgreed) ? 0.5 : 1,
                      cursor: (!privacyAgreed || !marketingAgreed) ? "not-allowed" : "pointer",
                    }}
                  >
                    저장하고 자료 보러 가기
                  </button>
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
                  onClick={() => {
                    const buyerName = name.trim();
                    proceedDownload(`${fileName} (${buyerName ? `회원: ${buyerName}` : "신규 가입"})`);
                  }}
                  style={{
                    marginTop: 14, width: "100%",
                    padding: "12px", background: "#1a1a1a",
                    color: "#fff", border: "none", borderRadius: 12,
                    fontSize: "0.92rem", fontWeight: 700,
                    cursor: "pointer", fontFamily: "inherit",
                  }}
                >
                  📥 다운로드 시작하기
                </button>

                <p style={{ fontSize: "0.75rem", color: "#aaa", marginTop: 10, lineHeight: 1.6 }}>
                  친구 추가는 선택이에요. 어떤 버튼을 누르셔도 자료는 받으실 수 있어요.
                </p>
              </div>
            )}

            {status === "downloading" && (
              <div style={{ padding: "12px 4px", textAlign: "center" }}>
                <div style={{ fontSize: 38, marginBottom: 8 }}>✅</div>
                <p style={{ fontSize: "1.05rem", fontWeight: 800, marginBottom: 4 }}>다운로드 시작!</p>
                <p style={{ fontSize: "0.82rem", color: "#888", marginBottom: 18 }}>{fileName}</p>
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
