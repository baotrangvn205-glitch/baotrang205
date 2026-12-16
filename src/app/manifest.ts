import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nguyễn Thị Bảo Trang – Portfolio",
    short_name: "Bảo Trang",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f7fb",
    theme_color: "#191b3a",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
