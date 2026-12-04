"use client";

import { useState, useEffect, useCallback } from "react";

type AddOnOption = { id: string; label: string; price: number };
type ProductOption = { id: string; name: string; price: number; addOns: AddOnOption[] };

type ManualOrder = {
  order_id: string;
  product_name: string | null;
  amount: number;
  buyer_name: string | null;
  buyer_email: string | null;
  user_id: string | null;
  created_at: string;
};

export default function ManualOrderForm({ products }: { products: ProductOption[] }) {
  const [productId, setProductId] = useState(products[0]?.id ?? "");
  const [addOnId, setAddOnId] = useState("none");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [shopName, setShopName] = useState("");
  const [memo, setMemo] = useState("");
  const [sendEmail, setSendEmail] = useState(true);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<string>("");
  const [recent, setRecent] = useState<ManualOrder[]>([]);

  const product = products.find((p) => p.id === productId);
  const addOn = product?.addOns.find((a) => a.id === addOnId);
  const total = (product?.price ?? 0) + (addOn?.price ?? 0);

  const loadRecent = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/manual-order");
      const data = await res.json();
      if (res.ok) setRecent(data.orders ?? []);
    } catch {
      // 목록 조회 실패는 등록 자체를 막지 않는다
    }
  }, []);

  useEffect(() => { loadRecent(); }, [loadRecent]);

  // 상품을 바꾸면 옵션은 초기화 (상품마다 옵션이 다름)
  useEffect(() => { setAddOnId("none"); }, [productId]);

  const handleSubmit = async () => {
    setError("");
    setResult("");

    if (name.trim().length < 2) return setError("성함을 입력해주세요.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError("이메일을 정확히 입력해주세요.");

    setSaving(true);
    try {
      const res = await fetch("/api/admin/manual-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, addOnId, name, phone, email, shopName, memo, sendEmail }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "등록에 실패했습니다.");
      } else {
        setResult(
          `등록 완료 · ${data.orderName} · ${Number(data.amount).toLocaleString()}원` +
          (data.linkedToAccount
            ? " · 회원 계정에 바로 연결됐어요."
            : " · 아직 계정 연결 전이에요. 이 이메일로 로그인하시면 자동 연결됩니다.") +
          (data.emailSent ? " · 안내 메일 발송함" : "") +
          (data.onboardingStatus === "awaiting_signup" ? " · 회원가입 후 나의 강의실에 접속하면 특전 지급·시작 안내가 자동 진행됩니다." : "") +
          (data.onboardingStatus === "needs_review" ? " · 시작 안내 발송 확인이 필요합니다. 중복 주문을 등록하지 마세요." : "")
        );
        setName(""); setPhone(""); setEmail(""); setShopName(""); setMemo(""); setAddOnId("none");
        loadRecent();
      }
    } catch {
      setError("등록 중 오류가 발생했습니다.");
    } finally {
      setSaving(false);
    }
  };

  const field = {
    width: "100%", padding: "12px 14px",
    border: "1px solid #DDD", borderRadius: 10,
    fontSize: "0.95rem", fontFamily: "inherit", outline: "none",
    background: "#fff", color: "#1a1a1a",
  } as const;
  const label = {
    display: "block", fontSize: "0.78rem", fontWeight: 800,
    color: "#666", marginBottom: 6,
  } as const;

  return (
    <>
      <div style={{ background: "#fff", border: "1px solid #EBEBEB", borderRadius: 16, padding: "26px 24px", marginBottom: 32 }}>
        <div style={{ display: "grid", gap: 16 }}>
          <div>
            <label style={label}>상품</label>
            <select value={productId} onChange={(e) => setProductId(e.target.value)} style={field}>
              {products.map((p) => (
                <option key={p.id} value={p.id}>{p.name} · {p.price.toLocaleString()}원</option>
              ))}
            </select>
          </div>

          {product && product.addOns.length > 0 && (
            <div>
              <label style={label}>옵션 (촬영 출장비 등)</label>
              <select value={addOnId} onChange={(e) => setAddOnId(e.target.value)} style={field}>
                {product.addOns.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.label}{a.price > 0 ? ` · +${a.price.toLocaleString()}원` : ""}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label style={label}>성함 *</label>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="홍길동" style={field} />
            </div>
            <div>
              <label style={label}>휴대폰</label>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01012345678" style={field} />
            </div>
          </div>

          <div>
            <label style={label}>이메일 *</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="example@email.com" style={field} />
            <p style={{ fontSize: "0.78rem", color: "#888", marginTop: 6, lineHeight: 1.6 }}>
              원장님이 <strong>로그인에 쓰실 이메일</strong>로 넣어주세요. 이 이메일로 로그인하면 내 강의실에 자동으로 연결됩니다.
            </p>
          </div>

          <div>
            <label style={label}>샵 이름</label>
            <input value={shopName} onChange={(e) => setShopName(e.target.value)} placeholder="예: 지은브로우 강남점" style={field} />
          </div>

          <div>
            <label style={label}>메모 (입금일, 특이사항)</label>
            <input value={memo} onChange={(e) => setMemo(e.target.value)} placeholder="예: 8/26 입금 · 세금계산서 발행 완료" style={field} />
          </div>

          <label style={{ display: "flex", alignItems: "center", gap: 10, fontSize: "0.9rem", cursor: "pointer", color: "#444" }}>
            <input type="checkbox" disabled={productId === "silhang-making"} checked={productId === "silhang-making" || sendEmail} onChange={(e) => setSendEmail(e.target.checked)} style={{ accentColor: "#2A5FFF" }} />
            {productId === "silhang-making" ? "이지셋업 강의·쿠폰·기획폼·예약 안내 자동 발송" : "결제 완료 안내 메일 보내기"}
          </label>

          <div style={{
            background: "#F5F8FF", border: "1px solid #D6E3FF",
            borderRadius: 12, padding: "16px 18px",
            display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap",
          }}>
            <span style={{ fontSize: "0.9rem", fontWeight: 700, color: "#444" }}>등록 금액</span>
            <span style={{ fontSize: "1.35rem", fontWeight: 900, color: "#2A5FFF", whiteSpace: "nowrap" }}>
              {total.toLocaleString()}원
            </span>
          </div>

          {error && (
            <div style={{ padding: 12, background: "#FFF0F0", border: "1px solid #FFCCCC", borderRadius: 8, fontSize: "0.88rem", color: "#CC3333", lineHeight: 1.6 }}>
              {error}
            </div>
          )}
          {result && (
            <div style={{ padding: 12, background: "#F0F8F0", border: "1px solid #C6E6C6", borderRadius: 8, fontSize: "0.88rem", color: "#2A7A2A", lineHeight: 1.6 }}>
              ✓ {result}
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={saving}
            style={{
              width: "100%", padding: 16,
              background: saving ? "#AAA" : "#2A5FFF",
              color: "#fff", border: "none", borderRadius: 12,
              fontSize: "1rem", fontWeight: 800,
              cursor: saving ? "not-allowed" : "pointer",
              fontFamily: "inherit",
            }}
          >
            {saving ? "등록 중..." : "계좌이체 결제 등록하기"}
          </button>
        </div>
      </div>

      <h2 style={{ fontSize: "1.05rem", fontWeight: 900, marginBottom: 12 }}>
        최근 계좌이체 등록 {recent.length > 0 && `· ${recent.length}건`}
      </h2>
      {recent.length === 0 ? (
        <p style={{ fontSize: "0.9rem", color: "#888", padding: "20px 0" }}>아직 등록된 계좌이체 건이 없어요.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {recent.map((o) => (
            <div key={o.order_id} style={{
              background: "#fff", border: "1px solid #EBEBEB", borderRadius: 12,
              padding: "14px 16px", fontSize: "0.88rem",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap", marginBottom: 4 }}>
                <strong style={{ color: "#1a1a1a" }}>{o.buyer_name} · {o.buyer_email}</strong>
                <span style={{ fontWeight: 800, whiteSpace: "nowrap" }}>{Number(o.amount).toLocaleString()}원</span>
              </div>
              <p style={{ color: "#888", fontSize: "0.82rem", lineHeight: 1.6 }}>
                {o.product_name} · {new Date(o.created_at).toLocaleDateString("ko-KR")}
                {" · "}
                <span style={{ color: o.user_id ? "#2A7A2A" : "#CC8800", fontWeight: 700 }}>
                  {o.user_id ? "계정 연결됨" : "로그인 대기"}
                </span>
              </p>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
