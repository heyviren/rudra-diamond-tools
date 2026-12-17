import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = "Rudra Diamond Tools – Diamond Tools Manufacturer in India";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Branded 1200×630 share image for WhatsApp, LinkedIn, Facebook and X previews. */
export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/images/rudra-logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(135deg, #141a4d 0%, #2a348d 60%, #e9038a 130%)",
          color: "#fff",
          fontFamily: "sans-serif",
          padding: 70,
          position: "relative",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", background: "#fff", borderRadius: 20, padding: "14px 24px", alignSelf: "flex-start" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={168} height={100} alt="" />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 26, letterSpacing: 6, color: "#ff8cc6", textTransform: "uppercase" }}>
              {`Since ${site.foundingYear} · Navsari, Gujarat`}
            </div>
            <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.1, marginTop: 16, maxWidth: 900 }}>
              Precision Diamond Tools Manufacturer in India
            </div>
            <div style={{ fontSize: 28, marginTop: 20, color: "#cfd3f5" }}>
              Diamond Sieves · Loupes · Tweezers · Ring Sizers · Laser Marking
            </div>
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            right: -90,
            top: -90,
            width: 380,
            height: 380,
            border: "50px solid rgba(255,255,255,0.08)",
            borderRadius: 60,
            transform: "rotate(45deg)",
          }}
        />
      </div>
    ),
    size,
  );
}
