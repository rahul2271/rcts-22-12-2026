import { ImageResponse } from "next/og";
export const alt = "RC Tech Solutions: Websites, CRMs and ERPs that make money";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "linear-gradient(135deg,#0B1020 0%,#1E1B4B 100%)", color: "#fff", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, fontFamily: "sans-serif" }}>
        <div style={{ fontSize: 28, color: "#A5B4FC", display: "flex" }}>// RC Tech Solutions</div>
        <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.05, display: "flex", flexDirection: "column" }}>
          <span>Websites that make money.</span>
          <span style={{ color: "#A5B4FC" }}>Or we say why they won’t.</span>
        </div>
        <div style={{ fontSize: 26, color: "#94A3B8", display: "flex" }}>rctechsolutions.com · Mohali, India</div>
      </div>
    ),
    size
  );
}
