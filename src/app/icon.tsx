import { ImageResponse } from "next/og";
import { loadDisplayFont } from "@/lib/og-font";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Monogram favicon: ink tile, the hero's Gopher-cyan status dot in the corner.
export default async function Icon() {
  const fonts = await loadDisplayFont("R");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          background: "#16223A",
          borderRadius: 14,
          color: "#F7F9FB",
          fontFamily: fonts.length ? "Bricolage" : undefined,
          fontWeight: 800,
          fontSize: 46,
          lineHeight: 1,
        }}
      >
        R
        <div style={{ position: "absolute", top: 9, right: 9, width: 11, height: 11, borderRadius: 99, background: "#00ADD8" }} />
      </div>
    ),
    { ...size, fonts },
  );
}
