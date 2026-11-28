import Image from "next/image";
import type { ReactNode } from "react";
import { getAsset, type AssetKey, type AssetSlot } from "@/content/assets";
import { Camera } from "./Icons";
import { Open } from "./ui";

/**
 * Renders the file for a slot if one is set in content/assets.ts.
 * Otherwise: photos/videos show a labelled placeholder; art shows the code-drawn `fallback`.
 */
export function MediaSlot({
  slot,
  fallback,
  aspect = "4 / 3",
  priority = false,
}: {
  slot: AssetKey;
  fallback?: ReactNode;
  aspect?: string;
  priority?: boolean;
}) {
  const a: AssetSlot = getAsset(slot);

  if (a.src && a.kind !== "video") {
    const img = (
      <Image
        className="media-img"
        src={a.src}
        alt={a.alt ?? ""}
        width={a.width ?? 1200}
        height={a.height ?? 900}
        priority={priority}
        sizes="(min-width: 900px) 50vw, 100vw"
        style={{ aspectRatio: aspect }}
      />
    );
    // A photo slot showing an abstract stand-in keeps its [OPEN] badge visible.
    if (a.kind === "photo" && a.open) {
      return (
        <div className="stand-in">
          {img}
          <span className="stand-in__badge">
            <Open>{a.open === "photo" ? "real photo to replace this illustration" : a.open}</Open>
          </span>
        </div>
      );
    }
    return img;
  }

  if (a.kind === "art") return <>{fallback}</>;

  return (
    <div className="photo-slot" style={{ aspectRatio: aspect }} role="img" aria-label={`Chỗ dành cho: ${a.label}`}>
      <div>
        <Camera size={34} className="photo-slot__icon" />
        <div className="photo-slot__label">{a.label}</div>
        {a.open && <Open>{a.open}</Open>}
      </div>
    </div>
  );
}
