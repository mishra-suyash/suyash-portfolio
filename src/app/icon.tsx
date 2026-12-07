import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#FFD43B", border: "4px solid #111", fontSize: 32, fontWeight: 900, color: "#111" }}>
        SM
      </div>
    ),
    size,
  );
}
