import { ImageResponse } from "next/og";

export const alt = "Brou SEO – Consultant SEO freelance et e-commerce à Abidjan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#e6e6e1", color: "#212121" }}>
        <div style={{ fontSize: 40, display: "flex" }}>Brou <span style={{ color: "#ff7a00", marginLeft: 12 }}>SEO</span></div>
        <div style={{ fontSize: 76, marginTop: 30, lineHeight: 1.1, display: "flex" }}>Consultant SEO freelance & e-commerce</div>
        <div style={{ fontSize: 34, marginTop: 30, color: "#475569", display: "flex" }}>Abidjan · Côte d'Ivoire · Afrique de l'Ouest</div>
      </div>
    ),
    size,
  );
}
