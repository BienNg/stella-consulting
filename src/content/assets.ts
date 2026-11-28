import type React from "react";

// One place for every image/video slot on the page.
// - kind "photo" / "video": must be REAL Stella material. Until `src` is set, a labelled placeholder renders.
// - kind "art": abstract illustration. Until a Higgsfield file is added, a code-drawn SVG renders.
// To swap in a file: put it in /public/media and set `src` (and width/height for images).

export type AssetSlot = {
  kind: "photo" | "video" | "art";
  label: string; // what belongs here (shown on the placeholder)
  open?: string; // the worksheet's [OPEN] note, if any
  src?: string;
  width?: number;
  height?: number;
  alt?: string;
};

export const assets = {
  heroArt: {
    kind: "art",
    label: "Hình minh họa trừu tượng: chòm sao",
    src: "/media/hero-art.webp", // Higgsfield, GPT Image 2.6
    width: 2048,
    height: 2048,
    alt: "Hình minh họa trừu tượng: một ngôi sao vàng và những điểm sáng nối thành con đường đi lên",
  },
  cofounderVideo: { kind: "video", label: "Video của nhà đồng sáng lập", open: "video of the co-founder" },
  solutionPhoto: { kind: "photo", label: "Ảnh thật", open: "photo" },
  noTemplateArt: {
    kind: "art",
    label: "Hình minh họa trừu tượng",
    src: "/media/no-template-art.webp", // Higgsfield, GPT Image 2.6
    width: 2336,
    height: 1744,
    alt: "Hình minh họa trừu tượng: một ô riêng biệt nổi bật giữa nhiều ô giống nhau",
  },
  constellationSky: { kind: "art", label: "Nền bầu trời trừu tượng (phần 5 bước)", src: "/media/constellation-sky.webp" },
  inkTexture: { kind: "art", label: "Nền tối trừu tượng cho các thẻ màu xanh đậm", src: "/media/ink-texture.jpg" },
  systemOwnerPhoto: { kind: "photo", label: "Ảnh thật", open: "photo" },
  valuePhoto: { kind: "photo", label: "Ảnh thật", open: "photo" },
  teamPhoto: { kind: "photo", label: "Ảnh đội ngũ", open: "real names, roles and team photos" },
  closingPhoto: { kind: "photo", label: "Ảnh thật", open: "photo" },
} satisfies Record<string, AssetSlot>;

export type AssetKey = keyof typeof assets;

export const getAsset = (k: AssetKey): AssetSlot => assets[k];

/** Background style for dark panels when an ink texture file is set; undefined keeps the flat colour. */
export function inkPanelStyle(): React.CSSProperties | undefined {
  const src = getAsset("inkTexture").src;
  if (!src) return undefined;
  return {
    backgroundImage: `linear-gradient(rgba(14,30,48,0.55), rgba(14,30,48,0.55)), url(${src})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  };
}
