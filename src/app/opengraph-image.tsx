import { ImageResponse } from "next/og";

export const alt = "ORVENNE — Architecture you can wear";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#141414", color: "#F6F5F2" }}>
        <div style={{ display: "flex", fontSize: 120, letterSpacing: 28 }}>ORVENNE</div>
        <div style={{ display: "flex", width: 160, height: 2, background: "#A65E3E", margin: "32px 0" }} />
        <div style={{ display: "flex", fontSize: 36, color: "#A65E3E" }}>Architecture you can wear.</div>
        <div style={{ display: "flex", fontSize: 22, marginTop: 56, opacity: 0.7 }}>Design concept by Ahmad Shabbir</div>
      </div>
    ),
    size,
  );
}