import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name} - portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, background: "#FFF4C2", color: "#111" }}>
        <div style={{ display: "flex", fontSize: 30, fontWeight: 800 }}>
          <div style={{ background: "#FF6B9D", border: "5px solid #111", padding: "6px 18px", boxShadow: "8px 8px 0 #111" }}>PORTFOLIO</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 120, fontWeight: 900, lineHeight: 1, display: "flex" }}>{profile.name}</div>
          <div style={{ fontSize: 40, fontWeight: 700, marginTop: 20, display: "flex" }}>{profile.title}</div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 28, fontWeight: 800 }}>
          {["GATE CSE AIR 227", "PhD · IIT Madras", "Systems for AI"].map((t, i) => (
            <div key={t} style={{ background: ["#FFD43B", "#4DD4AC", "#6C8CFF"][i], border: "5px solid #111", padding: "8px 20px", boxShadow: "6px 6px 0 #111" }}>{t}</div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
