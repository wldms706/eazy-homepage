import type { Metadata } from 'next';
import Link from 'next/link';
import CheckoutClient from './CheckoutClient';

export const metadata: Metadata = {
  title: 'Beratungsleitfaden für Permanent Make-up | 31.900 KRW',
  description: 'Ein 6-seitiger Beratungsleitfaden, der von einer koreanischen PMU-Expertin verwendet wird. Beschwerden reduzieren, Preise erhöhen, mehr Empfehlungen erhalten.',
  alternates: { canonical: 'https://www.jjeen-eazy.com/products/pre-consult-guide-de' },
  openGraph: {
    title: 'Beratungsleitfaden für Permanent Make-up | EAZY',
    description: 'Ein 6-seitiger Beratungsleitfaden aus Korea.',
    images: ['https://www.jjeen-eazy.com/images/pre-consult-guide-de-cover.jpg'],
    type: 'website',
  },
};

const PAGE_PREVIEWS = [
  { src: '/images/pre-consult-de/01_verstaendnis.jpg', label: 'Verständnis von PMU' },
  { src: '/images/pre-consult-de/02_haltbarkeit.jpg', label: 'Haltbarkeit' },
  { src: '/images/pre-consult-de/03_farbe.jpg', label: 'Farbe' },
  { src: '/images/pre-consult-de/04_brow_shapes.jpg', label: 'Brauen-Formen' },
  { src: '/images/pre-consult-de/05_gesichtsstruktur.jpg', label: 'Gesichtsstruktur' },
  { src: '/images/pre-consult-de/06_gesichtsbalance.jpg', label: 'Gesichtsbalance' },
];

export default function PreConsultGuideDePage() {
  return (
    <div style={{ background: '#fff', minHeight: '100vh', wordBreak: 'keep-all', overflow: 'hidden' }}>
      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(17,17,17,0.95)', backdropFilter: 'blur(20px)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontSize: '1.2rem', fontWeight: 900, color: '#fff', border: '2px solid rgba(255,255,255,0.3)', padding: '4px 12px', borderRadius: 8, textDecoration: 'none' }}>EAZY.</Link>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <Link href="/products/pre-consult-guide" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', textDecoration: 'none' }}>🇰🇷 KR</Link>
            <Link href="/products/pre-consult-guide-en" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', textDecoration: 'none' }}>🇬🇧 EN</Link>
            <Link href="/products/pre-consult-guide-ja" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', textDecoration: 'none' }}>🇯🇵 JP</Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section style={{ background: '#0a0a0a', color: '#fff', padding: '140px 24px 100px', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          fontSize: 'clamp(8rem, 28vw, 22rem)', fontWeight: 900, color: 'rgba(255,255,255,0.025)',
          letterSpacing: '-0.05em', lineHeight: 1, whiteSpace: 'nowrap', pointerEvents: 'none', zIndex: 0,
        }}>PRE-CONSULT</div>

        <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <p style={{ fontSize: '0.72rem', color: '#FFD700', letterSpacing: '4px', fontWeight: 800, marginBottom: 36, textTransform: 'uppercase' }}>Für PMU-Künstler · Verkaufslösung</p>
          <h1 style={{ fontSize: 'clamp(2.4rem, 8vw, 4.5rem)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 0.95, marginBottom: 36 }}>
            Beratung<br />
            <span style={{ color: '#FFD700' }}>schafft Umsatz.</span>
          </h1>
          <p style={{ fontSize: 'clamp(1rem, 2.8vw, 1.2rem)', lineHeight: 1.7, color: 'rgba(255,255,255,0.7)' }}>
            6-seitiger Beratungsleitfaden einer koreanischen PMU-Expertin,<br />
            die <strong style={{ color: '#FFD700' }}>500.000 KRW (~€370) pro Sitzung</strong> verlangt.
          </p>
        </div>
      </section>

      {/* Why Korean */}
      <section style={{ background: '#fff', padding: '80px 24px' }}>
        <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: '0.78rem', fontWeight: 800, color: '#2A5FFF', letterSpacing: '3px', marginBottom: 14, textTransform: 'uppercase' }}>Warum aus Korea lernen?</p>
          <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 2rem)', fontWeight: 900, lineHeight: 1.5, marginBottom: 20 }}>
            Korea hat einen der anspruchsvollsten PMU-Märkte der Welt.
          </h2>
          <p style={{ fontSize: 'clamp(1rem, 2.8vw, 1.1rem)', lineHeight: 1.9, color: '#555' }}>
            Kundinnen beurteilen Symmetrie, Farbe und Hautton-Anpassung mit höchster Präzision.<br />
            Um zu bestehen (und Premium-Preise zu verlangen), setzen Künstlerinnen auf detaillierte Voruntersuchungen.<br /><br />
            Dieser Leitfaden ist das exakte Tablet-Beratungssystem einer Veteranin mit 7 Jahren Erfahrung aus Cheonan, Südkorea,<br />
            deren Studio einen Gesamtumsatz von <strong>über 1 Milliarde KRW (€740K)</strong> erzielt hat.
          </p>
        </div>
      </section>

      {/* What you get */}
      <section style={{ background: '#FAFAFA', padding: '80px 24px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ background: '#0a0a0a', color: '#fff', borderRadius: 20, padding: 'clamp(32px, 5vw, 48px)', marginBottom: 36 }}>
            <p style={{ fontSize: '0.75rem', fontWeight: 800, color: '#FFD700', letterSpacing: '3px', marginBottom: 16, textTransform: 'uppercase' }}>Was Sie erhalten</p>
            <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 1.9rem)', fontWeight: 900, marginBottom: 24, lineHeight: 1.5 }}>
              6-seitiger Tablet-Beratungsleitfaden<br />
              <span style={{ color: '#FFD700' }}>auf Deutsch (PDF, 999KB)</span>
            </h2>
            <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.8)', lineHeight: 1.8 }}>
              Zeigen Sie es Ihren Kundinnen während der Beratung auf einem Tablet.<br />
              Drucken Sie es aus und legen Sie es in eine Mappe. Nutzen Sie es, wie Sie möchten.
            </p>
          </div>

          <h3 style={{ fontSize: 'clamp(1.1rem, 3vw, 1.4rem)', fontWeight: 900, marginBottom: 8, textAlign: 'center' }}>📄 6-Seiten Vorschau</h3>
          <p style={{ fontSize: '0.9rem', color: '#888', textAlign: 'center', marginBottom: 24 }}>Diese Seiten sind enthalten</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14 }}>
            {PAGE_PREVIEWS.map((p, i) => (
              <div key={p.src} style={{ background: '#fff', borderRadius: 12, border: '1px solid #EBEBEB', overflow: 'hidden', boxShadow: '0 4px 16px rgba(0,0,0,0.04)' }}>
                <div style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden', userSelect: 'none' }}>
                  <img src={p.src} alt={p.label} draggable={false} style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover', pointerEvents: 'none' }} />
                  <span style={{ position: 'absolute', top: 8, right: 8, background: '#B91C1C', color: '#fff', padding: '4px 10px', borderRadius: 6, fontSize: '0.7rem', fontWeight: 900, letterSpacing: '2px' }}>SAMPLE</span>
                  <div aria-hidden style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(-30deg, transparent 0 110px, rgba(255,255,255,0.85) 110px 195px)', mixBlendMode: 'overlay', pointerEvents: 'none' }} />
                  <div aria-hidden style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(-25deg)', pointerEvents: 'none' }}>
                    <span style={{ fontSize: 'clamp(1.4rem, 4vw, 2rem)', fontWeight: 900, color: 'rgba(185,28,28,0.65)', letterSpacing: '6px', textShadow: '0 0 8px rgba(255,255,255,0.6)' }}>SAMPLE</span>
                  </div>
                </div>
                <div style={{ padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#999' }}>{String(i + 1).padStart(2, '0')}</span>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#1a1a1a', textAlign: 'right' }}>{p.label}</span>
                </div>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 18, fontSize: '0.82rem', color: '#888', textAlign: 'center', lineHeight: 1.7 }}>
            ※ Vorschauen sind mit Wasserzeichen versehene Beispiele. Original-PDF (ohne Wasserzeichen) wird beim Kauf bereitgestellt.
          </p>
        </div>
      </section>

      {/* Price + CTA */}
      <section style={{ background: 'linear-gradient(135deg, #2A5FFF 0%, #5B82FF 100%)', color: '#fff', padding: '80px 24px' }}>
        <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 2rem)', fontWeight: 900, lineHeight: 1.5, marginBottom: 28 }}>
            Sorgen Sie sich nicht mehr um Ihren Servicepreis.<br />
            <span style={{ display: 'inline-block', borderBottom: '3px solid #FFD700', paddingBottom: 4, color: '#FFD700' }}>Bauen Sie zuerst ein Beratungssystem auf.</span>
          </h2>
          <div style={{ background: 'rgba(0,0,0,0.25)', borderRadius: 20, padding: '32px 24px', backdropFilter: 'blur(10px)' }}>
            <p style={{ fontSize: '0.85rem', opacity: 0.8, marginBottom: 8 }}>Einmalige Zahlung</p>
            <p style={{ fontSize: 'clamp(2.2rem, 7vw, 3rem)', fontWeight: 900, marginBottom: 6 }}>31.900<span style={{ fontSize: '1.1rem' }}> KRW</span></p>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, marginBottom: 4 }}>≈ ca. €19 EUR · $21 USD</p>
            <p style={{ fontSize: '0.85rem', opacity: 0.85 }}>📄 6-Seiten PDF (Deutsch) · Lebenslanger Zugriff</p>
          </div>
        </div>
      </section>

      {/* Checkout */}
      <section style={{ padding: '60px 24px', background: '#FAFAFA' }}>
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <div style={{ background: '#FFF5F5', border: '1px solid #FFD0D0', borderRadius: 12, padding: 20, marginBottom: 24 }}>
            <p style={{ fontSize: '0.9rem', fontWeight: 800, color: '#B91C1C', marginBottom: 8 }}>⚠️ Keine Rückerstattung</p>
            <ul style={{ paddingLeft: 18, fontSize: '0.85rem', color: '#444', lineHeight: 1.8, margin: 0 }}>
              <li><strong style={{ color: '#B91C1C' }}>Die Datei wird sofort nach der Zahlung bereitgestellt.</strong></li>
              <li>Aufgrund der Art digitaler Inhalte sind Rückerstattungen nicht möglich.</li>
              <li>Bitte prüfen Sie die Produktdetails sorgfältig vor dem Kauf.</li>
            </ul>
          </div>
          <CheckoutClient />
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: '#0a0a0a', color: 'rgba(255,255,255,0.5)', padding: '40px 24px', fontSize: '0.8rem', lineHeight: 1.8 }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <p style={{ fontWeight: 700, color: '#fff', marginBottom: 8 }}>Verkäuferinformationen</p>
          <p>찐이지 뷰티샵 비지니스 컨설팅 (Jjin-EAZY Beauty Shop Business Consulting)</p>
          <p>Vertreterin: 정지은 (Jung Ji-eun)</p>
          <p>Geschäftsreg.: 542-02-03878 · E-Commerce: 제 2025-서울종로-1362 호</p>
          <p>Adresse: 충청남도 천안시 동남구 풍세면 풍세산단로 290, 104동 504호, Südkorea</p>
          <p>Telefon: +82-10-3757-3918 · E-Mail: wldms706@gmail.com</p>
        </div>
      </footer>
    </div>
  );
}
