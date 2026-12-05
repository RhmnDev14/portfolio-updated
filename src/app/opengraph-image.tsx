import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { loadDisplayFont } from "@/lib/og-font";
import { site, siteUrl } from "@/lib/site";

export const alt = `${site.name}, backend developer building in Go`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Mirrors the hero: the stacked name is the one loud element, everything else stays quiet.
export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public", "profile.jpeg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const label = "Backend developer, building in Go";
  const domain = siteUrl.replace(/^https?:\/\//, "");
  const fonts = await loadDisplayFont(`${site.name}${label}${domain}`, [500, 800]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          gap: 48,
          background: "#E9EDF1",
          padding: "64px 72px",
          color: "#16223A",
          fontFamily: fonts.length ? "Bricolage" : undefined,
          fontWeight: 500,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 28, color: "#58637A" }}>
            <div style={{ width: 16, height: 16, borderRadius: 999, background: "#00ADD8" }} />
            {label}
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontWeight: 800,
              fontSize: 156,
              lineHeight: 0.86,
              letterSpacing: "-0.045em",
            }}
          >
            <span>Rahman</span>
            <span>Umardi</span>
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#58637A" }}>{domain}</div>
        </div>
        <img
          src={photoSrc}
          alt=""
          width={360}
          height={502}
          style={{ objectFit: "cover", borderRadius: 28, border: "6px solid #F7F9FB" }}
        />
      </div>
    ),
    { ...size, fonts },
  );
}
