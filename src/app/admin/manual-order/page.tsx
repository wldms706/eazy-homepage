import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isAdminEmail } from "@/lib/admin";
import { PRODUCTS } from "@/lib/products";
import ManualOrderForm from "./ManualOrderForm";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "계좌이체 결제 등록 | EAZY Admin",
  robots: { index: false, follow: false },
};

export default async function ManualOrderPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user || !isAdminEmail(user.email)) {
    redirect("/login?next=/admin/manual-order");
  }

  // 화면에 뿌릴 상품 목록 (EAZY SETUP처럼 옵션 있는 상품이 위로 오게)
  const products = Object.values(PRODUCTS)
    .map((p) => ({
      id: p.id,
      name: p.name,
      price: p.price,
      addOns: (p.addOns ?? []).map((a) => ({ id: a.id, label: a.label, price: a.price })),
    }))
    .sort((a, b) => b.addOns.length - a.addOns.length || b.price - a.price);

  return (
    <div style={{ background: "#FAFAFA", minHeight: "100vh" }}>
      <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(17,17,17,0.95)", backdropFilter: "blur(20px)" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 24px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link href="/" style={{ fontSize: "1.2rem", fontWeight: 900, color: "#fff", border: "2px solid rgba(255,255,255,0.3)", padding: "4px 12px", borderRadius: 8, textDecoration: "none" }}>EAZY.</Link>
          <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.85rem" }}>ADMIN</span>
        </div>
      </header>

      <main style={{ maxWidth: 720, margin: "0 auto", padding: "100px 24px 80px" }}>
        <p style={{ fontSize: "0.78rem", fontWeight: 800, color: "#2A5FFF", letterSpacing: "2px", textTransform: "uppercase", marginBottom: 8 }}>
          Manual Order
        </p>
        <h1 style={{ fontSize: "1.6rem", fontWeight: 900, marginBottom: 10 }}>계좌이체 결제 등록</h1>
        <p style={{ fontSize: "0.92rem", color: "#666", lineHeight: 1.8, marginBottom: 10, wordBreak: "keep-all" }}>
          계좌로 입금받은 건을 여기에 등록하면 <strong>카드 결제와 똑같이</strong> 처리됩니다.
          내 강의실에 상품이 뜨고, 진행 정보 폼과 1:1 미팅 예약 화면도 그대로 열려요.
        </p>
        <p style={{ fontSize: "0.85rem", color: "#888", lineHeight: 1.8, marginBottom: 28, wordBreak: "keep-all" }}>
          입금 확인 후에 등록해주세요. 세금계산서·현금영수증 발행은 별도로 처리하셔야 합니다.
        </p>

        <ManualOrderForm products={products} />
      </main>
    </div>
  );
}
