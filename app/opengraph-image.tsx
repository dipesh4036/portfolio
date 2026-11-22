import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Dipesh Sojitra, Software Developer in Ahmedabad";
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", background: "#0e0e0e", color: "#eeeeee", padding: 80 }}>
        <div style={{ fontSize: 96, fontWeight: 700 }}>Dipesh Sojitra</div>
        <div style={{ fontSize: 40, color: "#8a8a8a", marginTop: 16 }}>Software Developer · Ahmedabad, India</div>
        <div style={{ fontSize: 30, color: "#ff6b6b", marginTop: 40 }}>dipeshdev.site</div>
      </div>
    ),
    size,
  );
}
