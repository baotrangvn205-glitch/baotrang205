import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Nguyễn Thị Bảo Trang – Marketing Executive";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const fontDir = path.join(process.cwd(), "node_modules/@fontsource/be-vietnam-pro/files");
const font = (file: string) => readFile(path.join(fontDir, file));

export default async function OgImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "vi";
  const t = getDictionary(locale);

  const [latin700, viet700, latin400, viet400, photo] = await Promise.all([
    font("be-vietnam-pro-latin-700-normal.woff"),
    font("be-vietnam-pro-vietnamese-700-normal.woff"),
    font("be-vietnam-pro-latin-400-normal.woff"),
    font("be-vietnam-pro-vietnamese-400-normal.woff"),
    readFile(path.join(process.cwd(), "public/images/og-photo.jpg")),
  ]);
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const fullName = locale === "vi" ? "Nguyễn Thị Bảo Trang" : "Nguyen Thi Bao Trang";

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#f6f7fb", fontFamily: "BVP, BVPvi" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1, padding: "0 72px" }}>
          <div style={{ fontSize: 30, color: "#5a5f7d" }}>{fullName}</div>
          <div style={{ fontSize: 120, fontWeight: 700, color: "#191b3a", lineHeight: 0.95, marginTop: 12, letterSpacing: -3 }}>
            {t.hero.name}
          </div>
          <div style={{ fontSize: 36, color: "#d81b60", marginTop: 28, fontWeight: 700 }}>Marketing Executive</div>
          <div style={{ fontSize: 26, color: "#5a5f7d", marginTop: 12 }}>{t.hero.stories.slice(0, 2).join(" / ")}</div>
        </div>
        <div style={{ display: "flex", padding: "48px 56px 48px 0" }}>
          <img
            src={photoSrc}
            width={428}
            height={534}
            alt=""
            style={{ borderRadius: 32, objectFit: "cover" }}
          />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "BVP", data: latin700, weight: 700, style: "normal" },
        { name: "BVPvi", data: viet700, weight: 700, style: "normal" },
        { name: "BVP", data: latin400, weight: 400, style: "normal" },
        { name: "BVPvi", data: viet400, weight: 400, style: "normal" },
      ],
    },
  );
}
