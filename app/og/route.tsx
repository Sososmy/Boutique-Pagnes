import { ImageResponse } from "next/og";

// Image d'aperçu par défaut (accueil, catalogue, pagnes sans photo), servie sur /og.
const size = { width: 1200, height: 630 };

export function GET() {
  const selvage = "BOUTIQUE DE PAGNES   /   WAX, BAZIN ET PAGNES DE MARQUE   /   ";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#ffffff", color: "#1c2566" }}>
        <div style={{ display: "flex", background: "#1c2566", color: "#ffffff", fontSize: 22, padding: "14px 0", whiteSpace: "nowrap" }}>{selvage.repeat(3)}</div>
        <div style={{ flex: 1, display: "flex" }}>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 70px" }}>
            <div style={{ fontSize: 74, fontWeight: 800, lineHeight: 1.02 }}>Choisissez votre pagne. Réservez-le sur WhatsApp.</div>
            <div style={{ display: "flex", marginTop: 34 }}>
              <div style={{ background: "#f5b800", color: "#151833", fontSize: 30, fontWeight: 800, padding: "10px 22px" }}>Prix et stock en ligne</div>
            </div>
          </div>
          <div style={{ width: 330, display: "flex", background: "repeating-radial-gradient(circle at 50% 50%, #7a1f0e 0 18px, #f5b800 18px 36px, #1d5a3a 36px 54px)" }} />
        </div>
      </div>
    ),
    size,
  );
}
