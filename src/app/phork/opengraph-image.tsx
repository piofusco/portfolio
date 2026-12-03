import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Phork on iPhone and iPad";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function publicImage(path: string) {
  const data = await readFile(join(process.cwd(), "public", path));
  return `data:image/png;base64,${data.toString("base64")}`;
}

// Link preview for iMessage, Slack, and social sites: the app icon and name on
// the left, the theremin on iPad and the tuner on iPhone on the right.
export default async function Image() {
  const [icon, ipad, iphone] = await Promise.all([
    publicImage("apps/phork/icon.png"),
    publicImage("phork/ipad/theremin.png"),
    publicImage("phork/iphone/tuner.png"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#0c0a09",
          backgroundImage: "radial-gradient(circle at 75% 0%, rgba(99,102,241,0.45), transparent 60%)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 72px", width: 560 }}>
          <img src={icon} width={120} height={120} style={{ borderRadius: 28 }} alt="" />
          <div style={{ marginTop: 32, fontSize: 104, letterSpacing: -4, lineHeight: 1 }}>Phork</div>
          <div style={{ marginTop: 20, fontSize: 34, lineHeight: 1.3, color: "#d6d3d1" }}>
            Tune, keep time, catch ideas, and play a theremin with your hands.
          </div>
          <div style={{ marginTop: 28, fontSize: 22, color: "#fb923c" }}>
            Tuner · Metronome · Memos · Theremin
          </div>
        </div>

        <Frame src={ipad} left={730} top={50} width={370} height={533} padding={12} radius={20} />
        <Frame src={iphone} left={590} top={210} width={180} height={390} padding={8} radius={36} />
      </div>
    ),
    size,
  );
}

function Frame({
  src,
  left,
  top,
  width,
  height,
  padding,
  radius,
}: {
  src: string;
  left: number;
  top: number;
  width: number;
  height: number;
  padding: number;
  radius: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        display: "flex",
        padding,
        borderRadius: radius + padding,
        backgroundColor: "#1c1917",
        border: "1px solid rgba(255,255,255,0.15)",
        boxShadow: "0 30px 60px rgba(0,0,0,0.5)",
      }}
    >
      <img src={src} width={width} height={height} style={{ borderRadius: radius }} alt="" />
    </div>
  );
}
