import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { socialImage } from "@/lib/social-image";
import { colors } from "@/lib/tokens";

// Rendered once at build time and exported as out/og.png.
export const dynamic = "force-static";

const fontDir = join(process.cwd(), "src/assets/fonts");

const pockets = [
  { left: 4, top: 4 },
  { left: 230, top: 4 },
  { left: 0, top: 196 },
  { left: 234, top: 196 },
  { left: 4, top: 388 },
  { left: 230, top: 388 },
];

const balls = [
  { left: 150, top: 90, color: colors.mustard },
  { left: 110, top: 130, color: colors.ink },
  { left: 160, top: 200, color: colors.tomato },
  { left: 70, top: 190, color: colors.tomato },
  { left: 180, top: 280, color: colors.mustard },
  { left: 130, top: 330, color: colors.card },
];

/** The link preview card: name and headline beside a paper-cut pool table. */
export async function GET() {
  const [fredoka, nunito] = await Promise.all([
    readFile(join(fontDir, "Fredoka-Bold.ttf")),
    readFile(join(fontDir, "Nunito-Bold.ttf")),
  ]);

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        background: colors.paper,
        fontFamily: "Nunito",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: -200,
          bottom: -420,
          width: 1100,
          height: 560,
          borderRadius: "50%",
          background: colors.hillLight,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: -260,
          bottom: -440,
          width: 1200,
          height: 560,
          borderRadius: "50%",
          background: colors.hillDark,
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: 760,
          padding: "0 0 60px 80px",
        }}
      >
        <div style={{ fontFamily: "Fredoka", fontSize: 84, lineHeight: 1, color: colors.ink }}>
          {profile.name}
        </div>
        <div style={{ marginTop: 28, fontSize: 38, lineHeight: 1.3, color: colors.inkMuted }}>
          {profile.tagline}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          position: "absolute",
          right: 110,
          top: 70,
          padding: 20,
          borderRadius: 24,
          background: colors.card,
          boxShadow: `0 6px 0 ${colors.shadow}`,
          transform: "rotate(4deg)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -16,
            left: 100,
            width: 110,
            height: 32,
            background: colors.tape,
            transform: "rotate(-4deg)",
          }}
        />
        <div
          style={{
            display: "flex",
            position: "relative",
            width: 270,
            height: 424,
            borderRadius: 30,
            background: colors.rail,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 18,
              top: 18,
              width: 234,
              height: 388,
              borderRadius: 14,
              background: colors.teal,
            }}
          />
          {pockets.map((p) => (
            <div
              key={`${p.left}-${p.top}`}
              style={{
                position: "absolute",
                left: p.left,
                top: p.top,
                width: 36,
                height: 36,
                borderRadius: 18,
                background: colors.ink,
              }}
            />
          ))}
          {balls.map((b) => (
            <div
              key={`${b.left}-${b.top}`}
              style={{
                position: "absolute",
                left: b.left,
                top: b.top,
                width: 24,
                height: 24,
                borderRadius: 12,
                background: b.color,
                boxShadow: "2px 3px 0 rgba(47, 42, 36, 0.3)",
              }}
            />
          ))}
        </div>
      </div>
    </div>,
    {
      width: socialImage.width,
      height: socialImage.height,
      fonts: [
        { name: "Fredoka", data: fredoka, style: "normal", weight: 700 },
        { name: "Nunito", data: nunito, style: "normal", weight: 700 },
      ],
    },
  );
}
