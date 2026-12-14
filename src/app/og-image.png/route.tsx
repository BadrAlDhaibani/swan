import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { LOCKUP_HEIGHT, LOCKUP_WIDTH, lockupSvg } from "@/components/logo-paths";

// Social sharing image (1200x630). Generated once at build time and served as /og-image.png.
export const dynamic = "force-static";

const LOGO_WIDTH = 560;

export function GET() {
  const src = `data:image/svg+xml;base64,${Buffer.from(lockupSvg()).toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#F6F0E8",
          color: "#3A2D24",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 28,
            left: 28,
            right: 28,
            bottom: 28,
            border: "2px solid rgba(176,141,87,0.55)",
            display: "flex",
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={src} width={LOGO_WIDTH} height={Math.round((LOGO_WIDTH * LOCKUP_HEIGHT) / LOCKUP_WIDTH)} />
        <div style={{ marginTop: 34, width: 120, height: 2, background: "#B08D57", display: "flex" }} />
        <div style={{ marginTop: 30, fontSize: 26, letterSpacing: 4, color: "#745830", display: "flex" }}>
          {site.tagline}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
