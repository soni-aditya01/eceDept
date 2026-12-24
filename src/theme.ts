import { createLightTheme } from "@fluentui/react-components";
import type { BrandVariants } from "@fluentui/react-components";

const cipherBrandRamp: BrandVariants = {
  10: "#06111b",
  20: "#081b2c",
  30: "#0b253d",
  40: "#0d2f4e",
  50: "#0f385c",
  60: "#103b63",
  70: "#113d66",
  80: "#123b66",
  90: "#2b5274",
  100: "#486985",
  110: "#668097",
  120: "#8699ad",
  130: "#a7b5c5",
  140: "#c4cfda",
  150: "#dce3eb",
  160: "#f0f3f7",
};

export const cipherTheme = {
  ...createLightTheme(cipherBrandRamp),
  fontFamilyBase: '"Segoe UI", system-ui, sans-serif',
};
