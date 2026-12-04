import { ImageResponse } from "next/og";
import { hero, site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };
export const ogAlt = `${site.name}: ${hero.titleBefore}${hero.titleHighlight}${hero.titleAfter}`;

/*
 * Satori (el motor de next/og) no lee variables CSS: estos valores replican
 * los tokens de app/globals.css (blush-200, cocoa-900, cocoa-600, rose-600, blush-300).
 */
const token = {
  blush200: "#F6D5DC",
  blush300: "#F4C7D0",
  cocoa900: "#3B2F2C",
  cocoa600: "#6B5A55",
  rose600: "#9B3D58",
  cream50: "#FFFDF9",
};

export function renderOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: token.blush200,
          color: token.cocoa900,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -60,
            top: 120,
            width: 420,
            height: 560,
            borderRadius: "999px 999px 24px 24px",
            background: token.blush300,
          }}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 44, fontFamily: "serif" }}>{site.shortName}</div>
          <div style={{ fontSize: 18, letterSpacing: 3, color: token.cocoa600, marginTop: 8 }}>
            ADMINISTRACIÓN DE CONSORCIOS
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 820 }}>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 76, lineHeight: 1.08, fontFamily: "serif" }}>
            <span>{hero.titleBefore.trim()}&nbsp;</span>
            <span style={{ color: token.rose600, fontStyle: "italic" }}>{hero.titleHighlight}&nbsp;</span>
            <span>{hero.titleAfter.trim()}</span>
          </div>
          <div style={{ fontSize: 28, color: token.cocoa600, marginTop: 28 }}>
            {`${site.tagline} · ${site.years} años · ${site.buildings} consorcios`}
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}
