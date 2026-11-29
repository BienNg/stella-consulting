import type React from "react";

// Media slots for the Meridian-restyled Stella landing.
// Photos/art are Higgsfield-generated stand-ins until real Stella assets replace them.

export type AssetSlot = {
  kind: "photo" | "video" | "art";
  label: string;
  open?: string;
  src?: string;
  width?: number;
  height?: number;
  alt?: string;
  poster?: string;
};

export const assets = {
  heroPhoto: {
    kind: "photo",
    label: "Ảnh tư vấn 1:1",
    open: "real Stella consulting photo",
    src: "/media/hero-consult.webp",
    width: 1200,
    height: 1600,
    alt: "Hai chuyên gia tư vấn đang trao đổi 1:1 trong văn phòng",
  },
  heroBg: {
    kind: "art",
    label: "Nền hero nâu",
    src: "/media/bg-brown.webp",
    width: 1600,
    height: 900,
    alt: "",
  },
  strategyPhoto: {
    kind: "photo",
    label: "Ảnh coach thuyết trình",
    open: "real photo",
    src: "/media/strategy-speaker.webp",
    width: 900,
    height: 1200,
    alt: "Coach đang thuyết trình trong không gian làm việc hiện đại",
  },
  opsPhoto: {
    kind: "photo",
    label: "Ảnh họp nhóm",
    open: "real photo",
    src: "/media/ops-meeting.webp",
    width: 1200,
    height: 900,
    alt: "Nhóm đang họp và rà soát kế hoạch tăng trưởng",
  },
  opsBg: {
    kind: "art",
    label: "Nền lavender",
    src: "/media/bg-lavender.webp",
    width: 1600,
    height: 900,
    alt: "",
  },
  processPhoto: {
    kind: "photo",
    label: "Ảnh ăn mừng kết quả",
    open: "real photo",
    src: "/media/process-celebrate.webp",
    width: 1200,
    height: 900,
    alt: "Hai đồng nghiệp ăn mừng sau buổi làm việc",
  },
  team1: {
    kind: "photo",
    label: "Ảnh thành viên",
    open: "real name and photo",
    src: "/media/team-1.webp",
    width: 800,
    height: 1067,
    alt: "Chân dung thành viên đội ngũ Stella",
  },
  team2: {
    kind: "photo",
    label: "Ảnh thành viên",
    open: "real name and photo",
    src: "/media/team-2.webp",
    width: 800,
    height: 1067,
    alt: "Chân dung thành viên đội ngũ Stella",
  },
  team3: {
    kind: "photo",
    label: "Ảnh thành viên",
    open: "real name and photo",
    src: "/media/team-3.webp",
    width: 800,
    height: 1067,
    alt: "Chân dung thành viên đội ngũ Stella",
  },
  team4: {
    kind: "photo",
    label: "Ảnh thành viên",
    open: "real name and photo",
    src: "/media/team-4.webp",
    width: 800,
    height: 1067,
    alt: "Chân dung thành viên đội ngũ Stella",
  },
  brandMark: {
    kind: "art",
    label: "Logo mark Stella",
    src: "/media/brand-mark.webp",
    width: 512,
    height: 512,
    alt: "Biểu tượng Stella dạng hoa cam",
  },
  uiStat: {
    kind: "art",
    label: "Thẻ thống kê",
    src: "/media/ui-stat.webp",
    width: 640,
    height: 640,
    alt: "",
  },
  uiChart: {
    kind: "art",
    label: "Thẻ biểu đồ",
    src: "/media/ui-chart.webp",
    width: 800,
    height: 600,
    alt: "",
  },
} satisfies Record<string, AssetSlot>;

export type AssetKey = keyof typeof assets;

export const getAsset = (k: AssetKey): AssetSlot => assets[k];

export function inkPanelStyle(): React.CSSProperties | undefined {
  return undefined;
}
