/* eslint-disable @next/next/no-img-element */
import { DATA } from "@/data/resume";
import { ImageResponse } from "next/og";

export const runtime = "edge";

const WIDTH = 1200;
const HEIGHT = 630;

const coverImagePromise = fetch(
  new URL("../../../public/images/blog-cover.jpg", import.meta.url)
)
  .then((res) => (res.ok ? res.arrayBuffer() : null))
  .catch(() => null);

const avatarImagePromise = fetch(
  new URL("../../../public/marko-bogdanovski.jpg", import.meta.url)
)
  .then((res) => (res.ok ? res.arrayBuffer() : null))
  .catch(() => null);

function arrayBufferToDataUri(buffer: ArrayBuffer | null, mimeType: string): string | null {
  if (!buffer) return null;
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return `data:${mimeType};base64,${btoa(binary)}`;
}

function getTitleFontSize(title: string): { fontSize: number; lineHeight: number } {
  const len = title.length;
  if (len <= 42) return { fontSize: 54, lineHeight: 1.14 };
  if (len <= 78) return { fontSize: 44, lineHeight: 1.18 };
  if (len <= 115) return { fontSize: 38, lineHeight: 1.2 };
  return { fontSize: 33, lineHeight: 1.22 };
}

function truncateTitle(title: string, maxChars = 155): string {
  if (title.length <= maxChars) return title;
  return `${title.slice(0, maxChars - 1).trimEnd()}…`;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawTitle =
    searchParams.get("title")?.trim() || "Engineering Notes & Architecture";
  const title = truncateTitle(rawTitle);
  const eyebrow =
    searchParams.get("eyebrow")?.trim().toUpperCase() || "TECHNICAL WRITING";
  const date = searchParams.get("date")?.trim() || "";
  const rawTags = searchParams.get("tags")?.trim() || "";
  const tags = rawTags
    ? rawTags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean)
        .slice(0, 3)
    : [];

  const [coverBuffer, avatarBuffer] = await Promise.all([
    coverImagePromise,
    avatarImagePromise,
  ]);

  const coverDataUri = arrayBufferToDataUri(coverBuffer, "image/jpeg");
  const avatarDataUri = arrayBufferToDataUri(avatarBuffer, "image/jpeg");

  const { fontSize, lineHeight } = getTitleFontSize(title);
  const hostname = DATA.url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return new ImageResponse(
    (
      <div
        style={{
          width: `${WIDTH}px`,
          height: `${HEIGHT}px`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          backgroundColor: "#09090b",
          color: "#fafafa",
          overflow: "hidden",
          padding: "60px 68px",
        }}
      >
        {coverDataUri ? (
          <img
            src={coverDataUri}
            alt=""
            width={1200}
            height={675}
            style={{
              position: "absolute",
              top: "-22px",
              left: "0px",
              width: "1200px",
              height: "675px",
            }}
          />
        ) : null}

        {/* Directional readability scrim so text stays sharp over the artwork */}
        <div
          style={{
            position: "absolute",
            top: "0px",
            left: "0px",
            width: `${WIDTH}px`,
            height: `${HEIGHT}px`,
            display: "flex",
            background:
              "linear-gradient(90deg, rgba(9,9,11,0.94) 0%, rgba(9,9,11,0.84) 52%, rgba(9,9,11,0.22) 100%)",
          }}
        />

        {/* Subtle inner frame */}
        <div
          style={{
            position: "absolute",
            top: "20px",
            left: "20px",
            width: `${WIDTH - 40}px`,
            height: `${HEIGHT - 40}px`,
            display: "flex",
            borderRadius: "16px",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        />

        {/* Main content column */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            maxWidth: "740px",
          }}
        >
          {/* Eyebrow + optional date */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "24px",
            }}
          >
            <div
              style={{
                width: "9px",
                height: "9px",
                borderRadius: "9999px",
                backgroundColor: "#3b82f6",
                marginRight: "12px",
                display: "flex",
              }}
            />
            <span
              style={{
                fontSize: "15px",
                letterSpacing: "0.14em",
                color: "#93c5fd",
              }}
            >
              {eyebrow}
            </span>
            {date ? (
              <span
                style={{
                  fontSize: "15px",
                  color: "#71717a",
                  marginLeft: "16px",
                }}
              >
                · {date}
              </span>
            ) : null}
          </div>

          {/* Post title */}
          <div
            style={{
              display: "flex",
              fontSize: `${fontSize}px`,
              lineHeight,
              letterSpacing: "-0.025em",
              color: "#fafafa",
            }}
          >
            {title}
          </div>

          {/* Optional topic tags */}
          {tags.length > 0 ? (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                marginTop: "28px",
              }}
            >
              {tags.map((tag) => (
                <div
                  key={tag}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "7px 14px",
                    marginRight: "10px",
                    marginBottom: "8px",
                    borderRadius: "8px",
                    border: "1px solid rgba(255,255,255,0.14)",
                    backgroundColor: "rgba(24,24,27,0.72)",
                    color: "#d4d4d8",
                    fontSize: "15px",
                  }}
                >
                  {tag}
                </div>
              ))}
            </div>
          ) : null}
        </div>

        {/* Footer author + domain bar */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "22px",
            borderTop: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            {avatarDataUri ? (
              <img
                src={avatarDataUri}
                alt={DATA.name}
                width={46}
                height={46}
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "9999px",
                  border: "1px solid rgba(255,255,255,0.2)",
                  marginRight: "14px",
                }}
              />
            ) : null}
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "19px",
                  color: "#fafafa",
                }}
              >
                {DATA.name}
              </span>
              <span
                style={{
                  fontSize: "14px",
                  color: "#a1a1aa",
                  marginTop: "2px",
                }}
              >
                AI &amp; Distributed Systems
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "8px 16px",
              borderRadius: "9999px",
              border: "1px solid rgba(255,255,255,0.14)",
              backgroundColor: "rgba(9,9,11,0.75)",
              fontSize: "15px",
              color: "#e4e4e7",
            }}
          >
            {hostname}
          </div>
        </div>
      </div>
    ),
    {
      width: WIDTH,
      height: HEIGHT,
    }
  );
}
