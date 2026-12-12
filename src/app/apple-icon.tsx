import {
  BRAND_COLOR,
  BRAND_COLOR_FOREGROUND,
  LOGO_PATH,
  LOGO_STROKE_WIDTH,
  LOGO_VIEWBOX,
} from "@/lib/brand";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// full-bleed square: iOS rounds the corners itself
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: BRAND_COLOR,
        }}
      >
        <svg width="116" height="116" viewBox={LOGO_VIEWBOX}>
          <path
            d={LOGO_PATH}
            fill={BRAND_COLOR_FOREGROUND}
            stroke={BRAND_COLOR_FOREGROUND}
            strokeWidth={LOGO_STROKE_WIDTH}
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    size,
  );
}
