import type { ReactNode } from "react";

export type Device = "iphone" | "ipad" | "duo";

// Pixel size of an app's screenshots on a device, from its simulator exports.
export type ScreenSize = { width: number; height: number };

// The bezel and corner radii use container query units so a frame looks the
// same at any width.
export const devices: Record<Device, { label: string; bezel: string; screen: string }> = {
  iphone: {
    label: "iPhone",
    bezel: "rounded-[16cqw] p-[3.5cqw]",
    screen: "rounded-[12.5cqw]",
  },
  ipad: {
    label: "iPad",
    bezel: "rounded-[5cqw] p-[2.6cqw]",
    screen: "rounded-[2.6cqw]",
  },
  duo: {
    label: "Duo",
    bezel: "rounded-[7cqw] p-[3cqw]",
    screen: "rounded-[4.5cqw]",
  },
};

export function DeviceFrame({
  device,
  size,
  className = "",
  children,
}: {
  device: Device;
  size: ScreenSize;
  className?: string;
  children: ReactNode;
}) {
  const { bezel, screen } = devices[device];
  return (
    <div className={`@container ${className}`}>
      <div
        className={`bg-stone-900 shadow-2xl shadow-black/40 ring-1 ring-white/15 ring-inset ${bezel}`}
      >
        <div
          className={`relative overflow-hidden bg-black ${screen}`}
          style={{ aspectRatio: `${size.width} / ${size.height}` }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
