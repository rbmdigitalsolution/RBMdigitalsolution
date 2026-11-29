import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createElement } from "react";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

const logoData = readFileSync(
  join(process.cwd(), "public", "images", "rbm-logo-mark.png"),
  "base64",
);
const logoSrc = `data:image/png;base64,${logoData}`;

export const ogImageSize = { width: 1200, height: 630 };
export const ogImageContentType = "image/png";

export function createOgImage({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#0f172a",
          color: "#f8fafc",
          padding: 72,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: "2px",
            color: "#5eead4",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {createElement("img", { src: logoSrc, width: 44, height: 44, alt: "" })}
            <span>{siteConfig.name.toUpperCase()}</span>
          </div>
          <span>{eyebrow.toUpperCase()}</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-1px",
              maxWidth: 1040,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.35,
              color: "#cbd5e1",
              marginTop: 28,
              maxWidth: 1000,
            }}
          >
            {description}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 22,
            color: "#94a3b8",
            borderTop: "1px solid #334155",
            paddingTop: 24,
          }}
        >
          SaaS MVPs · Custom ERP portals · Next.js migration
        </div>
      </div>
    ),
    { ...ogImageSize },
  );
}
