import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default async function OgImage() {
  const [serif, portrait] = await Promise.all([
    readFile(path.join(process.cwd(), "src/fonts/og/instrument-serif-400.ttf")),
    readFile(path.join(process.cwd(), "src/assets/photos/og-portrait.jpg")),
  ]);
  const portraitSrc = `data:image/jpeg;base64,${portrait.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#111318", color: "#f4f1ea" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, width: 760 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 22, letterSpacing: 4 }}>
            <div style={{ width: 44, height: 44, borderRadius: 44, background: "#d4ff3a", color: "#111318", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Serif", fontSize: 24 }}>
              BK
            </div>
            BHANU.DIGITAL
          </div>
          <div style={{ fontFamily: "Serif", fontSize: 84, lineHeight: 0.95, display: "flex", flexWrap: "wrap" }}>
            <span>I turn marketing into</span>
            <span style={{ color: "#d4ff3a", margin: "0 18px" }}>measurable</span>
            <span>business growth.</span>
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#a8acb7" }}>
            {`${site.name} · Marketing leadership, analytics & AI-enabled execution`}
          </div>
        </div>
        <img src={portraitSrc} alt="" width={440} height={630} style={{ objectFit: "cover", width: 440, height: 630 }} />
      </div>
    ),
    { ...size, fonts: [{ name: "Serif", data: serif, style: "normal", weight: 400 }] },
  );
}
