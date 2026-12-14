import { ImageResponse } from "next/og";
import { MARK_HEIGHT, MARK_WIDTH, markSvg } from "@/components/logo-paths";

// Generated once at build time and served as /icon-48.png.
export const dynamic = "force-static";

export function GET() {
  const src = `data:image/svg+xml;base64,${Buffer.from(markSvg()).toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#F6F0E8",
          borderRadius: 10,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={src} width={Math.round((44 * MARK_WIDTH) / MARK_HEIGHT)} height={44} />
      </div>
    ),
    { width: 48, height: 48 },
  );
}
