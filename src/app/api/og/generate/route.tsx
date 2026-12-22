import { ImageResponse } from "next/og";
import { baseURL, schema } from "@/resources";

export const runtime = "nodejs";

/**
 * The longest title the card draws, in characters. The route is public, and a
 * title of any length would be laid out and rendered on every request; a real
 * page title never comes near it.
 */
const MAX_TITLE = 120;

/** Cut at `MAX_TITLE` characters (whole code points, so no broken emoji), with an ellipsis. */
function cappedTitle(raw: string): string {
  const chars = Array.from(raw.replace(/\s+/g, " ").trim());
  return chars.length > MAX_TITLE ? `${chars.slice(0, MAX_TITLE - 1).join("").trimEnd()}…` : chars.join("");
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const title = cappedTitle(url.searchParams.get("title") ?? "") || schema.name;

  /** Geist from Google Fonts; null when it can't be fetched, so the card still renders. */
  async function loadGoogleFont(font: string): Promise<ArrayBuffer | null> {
    try {
      const cssUrl = `https://fonts.googleapis.com/css2?family=${font}`;
      const css = await (await fetch(cssUrl)).text();
      const resource = css.match(/src: url\((.+)\) format\('(opentype|truetype)'\)/);
      if (!resource) return null;
      const response = await fetch(resource[1]);
      return response.ok ? await response.arrayBuffer() : null;
    } catch {
      return null;
    }
  }

  const fontData = await loadGoogleFont("Geist:wght@400");

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        padding: "4rem 5rem",
        background: "#151515",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: "4rem",
          fontStyle: "normal",
          color: "white",
        }}
      >
        <span
          style={{
            padding: "1rem",
            fontSize: "5rem",
            lineHeight: "6rem",
            letterSpacing: "-0.05em",
            whiteSpace: "wrap",
            textWrap: "balance",
            overflow: "hidden"
          }}
        >
          {title}
        </span>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "5rem",
          }}
        >
          {schema.logo ? (
            <img
              alt=""
              src={new URL(schema.logo, baseURL).toString()}
              style={{
                width: "12rem",
                height: "12rem",
                objectFit: "cover",
                borderRadius: "100%",
              }}
            />
          ) : null}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
            }}
          >
            <span
              style={{
                fontSize: "4.5rem",
                lineHeight: "4.5rem",
                whiteSpace: "pre-wrap",
                textWrap: "balance",
              }}
            >
              {schema.name}
            </span>
            <span
              style={{
                fontSize: "2.5rem",
                lineHeight: "2.5rem",
                whiteSpace: "pre-wrap",
                textWrap: "balance",
                opacity: "0.6",
              }}
            >
              {schema.type}
            </span>
          </div>
        </div>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: fontData ? [{ name: "Geist", data: fontData, style: "normal" }] : undefined,
    },
  );
}