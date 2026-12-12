import {
  BRAND_NAME,
  LOGO_PATH,
  LOGO_STROKE_WIDTH,
  LOGO_VIEWBOX,
} from "@/lib/brand";
import { cn } from "@/lib/utils";

// the mark alone; takes its color from the text color and its size from className
export const LogoMark = ({
  className,
  title,
}: {
  className?: string;
  // pass a title only when the mark stands alone as the brand name
  title?: string;
}) => (
  <svg
    viewBox={LOGO_VIEWBOX}
    fill="currentColor"
    stroke="currentColor"
    strokeWidth={LOGO_STROKE_WIDTH}
    strokeLinejoin="round"
    className={cn("size-[1.15em] shrink-0", className)}
    role={title ? "img" : undefined}
    aria-label={title}
    aria-hidden={title ? undefined : true}
  >
    <path d={LOGO_PATH} />
  </svg>
);

// mark + wordmark; scales with font-size
export const Logo = ({ className }: { className?: string }) => (
  <span
    className={cn(
      "inline-flex items-center gap-[0.3em] font-extrabold leading-none text-primary",
      className,
    )}
  >
    <LogoMark />
    {/* Baloo 2 sits high in its line box, so nudge the word down to center it on the mark */}
    <span className="translate-y-[0.06em]">{BRAND_NAME}</span>
  </span>
);
