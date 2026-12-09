import { ImageResponse } from "next/og";
import { getServicePage } from "@/data/service-pages";

/**
 * The share card (Open Graph image, 1200 x 630) for the main offer page, in the Webixus colours:
 * near black, lime and cream, with the green mark. Only pages with an offer block have one.
 */
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const service = getServicePage(slug);
  if (!service?.offer) return new Response("Not found", { status: 404 });

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", backgroundColor: "#0a0a0a", padding: "72px 80px" }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <svg width="40" height="70" viewBox="0 0 217.28 377.904" fill="#8BC43D">
            <path d="M83.0434 302.626L65.459 377.904H130.12L217.28 0.117188H169.559L99.9748 302.626H83.0434Z" />
            <path d="M45.5521 0H107.282L61.7298 194.832H0L45.5521 0Z" />
            <path d="M48.0839 210.911L30.5078 286.189H95.1684L162.274 0.126221H114.553L65.0236 210.911H48.0839Z" />
          </svg>
          <div style={{ marginLeft: 24, display: "flex", backgroundColor: "#bcea3e", color: "#0a0a0a", borderRadius: 40, padding: "10px 26px", fontSize: 28 }}>{service.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ color: "#f5f0ed", fontSize: 92, lineHeight: 1.05, letterSpacing: -2 }}>{service.card.headline}</div>
          <div style={{ marginTop: 28, color: "#f5f0ed", opacity: 0.8, fontSize: 34, lineHeight: 1.35, maxWidth: 960 }}>{service.offer.heroText}</div>
        </div>
        <div style={{ display: "flex", color: "#bcea3e", fontSize: 30 }}>Webixus</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
