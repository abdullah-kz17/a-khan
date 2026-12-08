import { ImageResponse } from "next/og";
import { CLINIC } from "@/content/clinic";

// 1200×630 share image used for every page (WhatsApp, Facebook, LinkedIn, X previews).
export const alt = `${CLINIC.name} – physiotherapy and chiropractic clinic in Fateh Garh, Lahore`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#153e75", padding: 72, color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 26, color: "#a3e07a", letterSpacing: 3, textTransform: "uppercase" }}>
          “{CLINIC.tagline}”
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>A-Khan Physiotherapy</div>
          <div style={{ fontSize: 40, marginTop: 12, color: "#dbe7f5" }}>& Kinetic Expert Clinic · Fateh Garh, Lahore</div>
        </div>
        <div style={{ display: "flex", gap: 24, fontSize: 28 }}>
          <div style={{ display: "flex", background: "#7cc242", color: "#153e75", padding: "12px 24px", borderRadius: 14, fontWeight: 700 }}>
            Rated {CLINIC.google.rating} on Google
          </div>
          <div style={{ display: "flex", background: "rgba(255,255,255,0.12)", padding: "12px 24px", borderRadius: 14 }}>Male &amp; female DPT doctors</div>
          <div style={{ display: "flex", background: "rgba(255,255,255,0.12)", padding: "12px 24px", borderRadius: 14 }}>Home visits</div>
        </div>
      </div>
    ),
    size
  );
}
