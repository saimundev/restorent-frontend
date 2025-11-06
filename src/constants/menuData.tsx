export const menu = [
  { label: "All", value: "all" },
  { label: "Published", value: "published" },
  { label: "Drafts", value: "draft" },
];

export const customizeColor = [
  { label: "Primary Color", key: "primaryColor" },
  { label: "Secondary Color", key: "secondaryColor" },
  { label: "Accent Color", key: "accentColor" },
  { label: "Text Color", key: "textColor" },
  { label: "Background Color", key: "backgroundColor" },
] as const;

export const IMAGE_TYPE = [
  "rounded-none",
  "rounded-lg",
  "rounded-2xl",
  "rounded-4xl",
  "rounded-full",
] as const;

export type ImageType = (typeof IMAGE_TYPE)[number];
export const customImageSizeOptions: { label: string; value: ImageType }[] = [
  { label: "None", value: "rounded-none" },
  { label: "Small", value: "rounded-lg" },
  { label: "Medium", value: "rounded-2xl" },
  { label: "Large", value: "rounded-4xl" },
  { label: "Full", value: "rounded-full" },
] as const;

export const spaceMap: Record<number, string> = {
  0: "space-y-0",
  1: "space-y-1",
  2: "space-y-2",
  3: "space-y-3",
  4: "space-y-4",
  5: "space-y-5",
  6: "space-y-6",
  7: "space-y-7",
  8: "space-y-8",
  9: "space-y-9",
  10: "space-y-10",
} as const;

export const gapMap: Record<number, string> = {
  0: "gap-0",
  1: "gap-1",
  2: "gap-2",
  3: "gap-3",
  4: "gap-4",
  5: "gap-5",
  6: "gap-6",
  7: "gap-7",
  8: "gap-8",
  9: "gap-9",
  10: "gap-10",
} as const;

export const menuRoundedMap: Record<number, string> = {
  0: "rounded-none",
  1: "rounded-sm",
  2: "rounded",
  3: "rounded-md",
  4: "rounded-lg",
  5: "rounded-xl",
  6: "rounded-2xl",
  7: "rounded-3xl",
  8: "rounded-[30px]",
  9: "rounded-[40px]",
  10: "rounded-[48px]",
} as const;

export const imageRoundedMap: Record<number, string> = {
  0: "rounded-none",
  1: "rounded-sm",
  2: "rounded",
  3: "rounded-md",
  4: "rounded-lg",
  5: "rounded-xl",
  6: "rounded-2xl",
  7: "rounded-3xl",
  8: "rounded-[30px]",
  9: "rounded-[40px]",
  10: "rounded-full",
} as const;

export const FONTS = [
  "font-playfair",
  "font-merriweather",
  "font-dancing",
  "font-lobster",
  "font-pacifico",
  "font-raleway",
  "font-vibes",
  "font-inter",
] as const;
export type FontType = (typeof FONTS)[number];
export const fonts: { label: string; value: FontType }[] = [
  { label: "Playfair Display", value: "font-playfair" },
  { label: "Merriweather", value: "font-merriweather" },
  { label: "Dancing Script", value: "font-dancing" },
  { label: "Lobster", value: "font-lobster" },
  { label: "Pacifico", value: "font-pacifico" },
  { label: "Raleway", value: "font-raleway" },
  { label: "Great Vibes", value: "font-vibes" },
  { label: "Inter", value: "font-inter" },
] as const;

export const fontMap = Object.fromEntries(
  fonts.map((font) => [font.value, font.value])
);

export const SIZE = [
  "text-xs",
  "text-sm",
  "text-base",
  "text-lg",
  "text-xl",
  "text-2xl",
  "text-3xl",
  "text-4xl",
  "text-5xl",
  "text-6xl",
  "text-7xl",
  "text-8xl",
  "text-9xl",
] as const;
export type SizeType = (typeof SIZE)[number];
export const fontSizes: { label: string; value: SizeType }[] = [
  { label: "xs", value: "text-xs" },
  { label: "sm", value: "text-sm" },
  { label: "base", value: "text-base" },
  { label: "lg", value: "text-lg" },
  { label: "xl", value: "text-xl" },
  { label: "2xl", value: "text-2xl" },
  { label: "3xl", value: "text-3xl" },
  { label: "4xl", value: "text-4xl" },
  { label: "5xl", value: "text-5xl" },
  { label: "6xl", value: "text-6xl" },
  { label: "7xl", value: "text-7xl" },
  { label: "8xl", value: "text-8xl" },
  { label: "9xl", value: "text-9xl" },
] as const;

export const fontSizeMap: Record<string, string> = Object.fromEntries(
  fontSizes.map((size) => [size.value, size.value])
);

export const WEIGHT = [
  "font-thin",
  "font-extralight",
  "font-light",
  "font-normal",
  "font-medium",
  "font-semibold",
  "font-bold",
  "font-extrabold",
  "font-black",
] as const;
export type WeightType = (typeof WEIGHT)[number];
export const fontWeight: { label: string; value: WeightType }[] = [
  { label: "Thin", value: "font-thin" },
  { label: "Extra Light", value: "font-extralight" },
  { label: "Light", value: "font-light" },
  { label: "Normal", value: "font-normal" },
  { label: "Medium", value: "font-medium" },
  { label: "Semi Bold", value: "font-semibold" },
  { label: "Bold", value: "font-bold" },
  { label: "Extra Bold", value: "font-extrabold" },
  { label: "Black", value: "font-black" },
] as const;

export const fontWeightMap: Record<string, string> = Object.fromEntries(
  fontWeight.map((weight) => [weight.value, weight.value])
);
