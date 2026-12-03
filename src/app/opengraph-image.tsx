import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { RESUME_DATA } from "@/data/resume-data";
import { getCurrentRole, getPageTitle } from "@/lib/resume";

export const alt = getPageTitle(RESUME_DATA);
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

// Palette: deep teal card, muted teal photo backdrop, cream text, peach accent
// (the accent echoes the skin tone, teal is its complement).
const colors = {
  bg: "#0f2c33",
  ink: "#f3ead8",
  muted: "#a9bdb9",
  accent: "#f0a27a",
  photoTop: "#7ba5a4",
  photoBottom: "#4c7a7e",
};

const read = (...segments: string[]) =>
  readFile(join(process.cwd(), ...segments));

const readGeist = (file: string) =>
  read("node_modules/geist/dist/fonts/geist-sans", file);

export default async function Image() {
  const [cutout, geistLight, geistRegular, geistSemiBold] = await Promise.all([
    read("src/data/avatar-cutout.png"),
    readGeist("Geist-Light.ttf"),
    readGeist("Geist-Regular.ttf"),
    readGeist("Geist-SemiBold.ttf"),
  ]);
  const photo = `data:image/png;base64,${cutout.toString("base64")}`;

  const role =
    RESUME_DATA.preview?.role ?? getCurrentRole(RESUME_DATA.work)?.title ?? "";
  const tagline = RESUME_DATA.preview?.tagline ?? RESUME_DATA.about;
  const [first, ...rest] = RESUME_DATA.name.split(" ");
  const nameLines =
    rest.length >= 3
      ? [`${first} ${rest[0]}`, rest.slice(1).join(" ")]
      : [RESUME_DATA.name];

  return new ImageResponse(
    <div
      style={{
        background: colors.bg,
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "space-between",
        padding: "80px",
        fontFamily: "Geist",
        color: colors.ink,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "640px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: "23px",
            color: colors.muted,
          }}
        >
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "6px",
              background: colors.accent,
              marginRight: "14px",
            }}
          />
          {role}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {nameLines.map((line) => (
            <div
              key={line}
              style={{
                fontSize: "69px",
                fontWeight: 600,
                lineHeight: 1.04,
                letterSpacing: "-0.035em",
              }}
            >
              {line}
            </div>
          ))}
          <div
            style={{
              fontSize: "29px",
              fontWeight: 300,
              lineHeight: 1.3,
              letterSpacing: "-0.01em",
              color: colors.muted,
              marginTop: "24px",
              maxWidth: "560px",
            }}
          >
            {tagline}
          </div>
        </div>

        <div
          style={{
            fontSize: "26px",
            fontWeight: 600,
            letterSpacing: "-0.01em",
            color: colors.accent,
          }}
        >
          {new URL(RESUME_DATA.siteUrl).host}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          width: "354px",
          height: "470px",
          borderRadius: "32px",
          overflow: "hidden",
          backgroundImage: `radial-gradient(circle at 50% 0%, ${colors.photoTop}, ${colors.photoBottom})`,
        }}
      >
        {/* biome-ignore lint/performance/noImgElement: ImageResponse context requires img element */}
        <img
          src={photo}
          alt={RESUME_DATA.name}
          style={{
            width: "372px",
            height: "494px",
            marginLeft: "-9px",
            objectFit: "cover",
            objectPosition: "top",
          }}
        />
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Geist", data: geistLight, weight: 300, style: "normal" },
        { name: "Geist", data: geistRegular, weight: 400, style: "normal" },
        { name: "Geist", data: geistSemiBold, weight: 600, style: "normal" },
      ],
    }
  );
}
