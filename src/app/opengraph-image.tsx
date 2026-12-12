import { LOGO_PATH, LOGO_STROKE_WIDTH } from "@/lib/brand";
import { ImageResponse } from "next/og";

// one shared, spoiler-free preview card for every link (quick links and custom pages alike):
// the chat shows that something is waiting, never the photos or words inside it
export const alt = "Someone has something to tell you. Tap to open.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          gap: 36,
          background:
            "radial-gradient(120% 120% at 50% 0%, #c41e48 0%, #6e0f28 70%, #3d0716 100%)",
          color: "white",
        }}
      >
        <svg
          width="440"
          height="290"
          viewBox="0 0 440 290"
          style={{ filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.45))" }}
        >
          <rect x="10" y="10" width="420" height="270" rx="16" fill="#f8ead8" />
          <path d="M10 280 L220 150 L430 280 Z" fill="#f1dcc4" />
          <path d="M26 10 L220 170 L414 10 Z" fill="#e9cfb2" />
          <circle cx="220" cy="168" r="44" fill="#c41e48" />
          {/* the brand mark as the wax seal: 100-unit art scaled to 50px, centered on the seal */}
          <g transform="translate(195 142) scale(0.5)">
            <path
              d={LOGO_PATH}
              fill="#fff"
              stroke="#fff"
              strokeWidth={LOGO_STROKE_WIDTH}
              strokeLinejoin="round"
            />
          </g>
        </svg>
        <div style={{ display: "flex", fontSize: 60, fontWeight: 800 }}>
          Someone has something to tell you
        </div>
        <div style={{ display: "flex", fontSize: 34, opacity: 0.8 }}>
          Tap to open. Take your time.
        </div>
      </div>
    ),
    size,
  );
}
