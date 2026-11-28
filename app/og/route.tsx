import { ImageResponse } from "next/og";

// Image d'aperçu par défaut (accueil, catalogue, pagnes sans photo), servie sur /og.
const size = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#17120e", color: "#f7eee3", fontFamily: "Georgia, serif" }}>
        <div style={{ width: 440, height: "100%", display: "flex", background: "linear-gradient(135deg,#7c2d12,#f59e0b,#14532d)" }} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: 70 }}>
          <div style={{ fontSize: 24, letterSpacing: 6, textTransform: "uppercase", color: "#f1c66e" }}>Boutique de pagnes · Bénin</div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.02, marginTop: 24 }}>Le pagne qui révèle votre élégance.</div>
          <div style={{ fontSize: 28, marginTop: 32, color: "rgba(247,238,227,.7)" }}>Wax · Bazin · Commande sur WhatsApp</div>
        </div>
      </div>
    ),
    size,
  );
}
