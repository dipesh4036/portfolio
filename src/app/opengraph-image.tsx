import { ImageResponse } from "next/og";

export const alt = "Dipesh Sojitra — Software Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0a0a0a",
          color: "#fafafa",
          padding: "64px 72px",
          border: "1px solid #262626",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px dashed #262626",
            paddingBottom: "24px",
            fontSize: "20px",
            color: "#a3a3a3",
          }}
        >
          <span>dipeshdev.site</span>
          <span>Ahmedabad, India</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 400,
              lineHeight: 1.05,
              fontFamily: "serif",
              letterSpacing: "-0.02em",
            }}
          >
            Dipesh Sojitra
          </div>
          <div
            style={{
              fontSize: "30px",
              fontWeight: 500,
              color: "#d4d4d4",
            }}
          >
            Software Engineer
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#a3a3a3",
              maxWidth: "820px",
              lineHeight: 1.4,
            }}
          >
            Software engineer exploring design engineering, AI, and creative
            development.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px dashed #262626",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#a3a3a3",
          }}
        >
          <span>Stay curious. Keep building.</span>
          <span>@dipesh4036</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
