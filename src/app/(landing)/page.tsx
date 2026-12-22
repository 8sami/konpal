import { HomeContent, generateHomeMetadata } from "./home-content";

export const generateMetadata = generateHomeMetadata;

/**
 * `/`: the landing page, and its one indexed URL. It is static, so the CDN
 * answers it without running a function. Everyone — signed in or not — gets
 * this page; the dashboard lives at /app behind sign-in.
 */
export default function Home() {
  return <HomeContent />;
}
