import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const fontsDir = join(process.cwd(), "node_modules/@fontsource/sora/files");

/** Branded social-sharing image used by every route's opengraph-image.tsx. */
export async function ogImage({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  const [sora600, sora400, logo] = await Promise.all([
    readFile(join(fontsDir, "sora-latin-600-normal.woff")),
    readFile(join(fontsDir, "sora-latin-400-normal.woff")),
    readFile(join(process.cwd(), "public/brand/logo-on-dark.png")),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        background: "#0B1A3A",
        backgroundImage:
          "radial-gradient(circle at 85% 10%, rgba(124,77,255,0.45), transparent 45%), radial-gradient(circle at 10% 100%, rgba(31,91,255,0.45), transparent 50%)",
        fontFamily: "Sora",
        color: "white",
        position: "relative",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logoSrc} width={340} height={75} alt="" />

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontSize: 24,
            fontWeight: 600,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#22C7F5",
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: title.length > 48 ? 58 : 68,
            fontWeight: 600,
            lineHeight: 1.1,
            letterSpacing: -1.5,
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 22,
          fontWeight: 400,
          color: "rgba(255,255,255,0.7)",
        }}
      >
        <div style={{ display: "flex" }}>
          Staff Management · Digital Marketing · IT Services
        </div>
        <div style={{ display: "flex" }}>Dubai, UAE</div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 8,
          backgroundImage: "linear-gradient(90deg, #22C7F5, #1F5BFF, #7C4DFF)",
        }}
      />
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: "Sora", data: sora600, weight: 600, style: "normal" },
        { name: "Sora", data: sora400, weight: 400, style: "normal" },
      ],
    },
  );
}
