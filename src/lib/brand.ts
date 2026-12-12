// the brand mark ("The Ask"): a heart that is also a speech bubble.
// Kept here as plain data so the React component, the app icons and the link-preview image all draw the same shape.
// Standalone files for use outside the app live in public/brand/.
export const BRAND_NAME = "Propose";

// hex twins of --primary / --primary-foreground, for places CSS variables can't reach (generated images, manifest)
export const BRAND_COLOR = "#c70036";
export const BRAND_COLOR_FOREGROUND = "#fff1f2";

export const LOGO_VIEWBOX = "0 0 100 100";
// drawn with a round-joined stroke of the same color, which is what softens the corners
export const LOGO_STROKE_WIDTH = 5;
export const LOGO_PATH =
  "M50 26C46 18 39 14 31 14C19 14 10 24 10 37C10 52 23 65 37 76C36 82 32 87 26 90C38 91 48 87 54 80C71 68 90 54 90 37C90 24 81 14 69 14C61 14 54 18 50 26Z";
