import { ImageResponse } from "next/og";
import { appleTouchIcon } from "@/lib/social-image";
import { colors } from "@/lib/tokens";

// Rendered once at build time and exported as out/apple-touch-icon.png.
export const dynamic = "force-static";

/** Home screen icon for iOS: the same red ball on teal cloth as icon.svg. */
export function GET() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        background: colors.teal,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 108,
          height: 108,
          borderRadius: 54,
          background: colors.tomato,
          boxShadow: "6px 8px 0 rgba(47, 42, 36, 0.3)",
        }}
      >
        <div style={{ width: 46, height: 46, borderRadius: 23, background: colors.card }} />
      </div>
    </div>,
    { width: appleTouchIcon.size, height: appleTouchIcon.size },
  );
}
