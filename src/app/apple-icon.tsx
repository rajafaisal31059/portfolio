import { ImageResponse } from "next/og";
import { colors } from "@/lib/tokens";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home screen icon for iOS: the same red ball on teal cloth as icon.svg. */
export default function AppleIcon() {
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
    size,
  );
}
