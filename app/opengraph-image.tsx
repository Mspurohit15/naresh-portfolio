import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name}, ${site.role} in Berlin`;

export default async function OgImage() {
  const photo = await readFile(join(process.cwd(), "public/naresh.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#ffd21f", color: "#161714" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 760, padding: 64 }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: -2 }}>{site.name}</div>
          <div style={{ fontSize: 38, marginTop: 28 }}>{site.role}</div>
          <div style={{ fontSize: 30, marginTop: 14 }}>Angular, C#/ASP.NET Core, Azure. Berlin.</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={src} width={440} height={630} style={{ objectFit: "cover" }} />
      </div>
    ),
    size,
  );
}
