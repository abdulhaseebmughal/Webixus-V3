import { permanentRedirect } from "next/navigation";

// Pricing has become the Services page; old links and bookmarks land there.
export default function PricingPage() {
  permanentRedirect("/services");
}
