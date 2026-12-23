import {
  Faq,
  Hero,
  Impact,
  Purpose,
  Statement,
  Trail,
  VolunteerWall,
  WaysToSupport,
} from "@/app/(landing)/components";
import { Column, Meta, Schema } from "@once-ui-system/core";
import { baseURL, landing } from "@/resources";

/**
 * The landing page, served at `/` — the one indexed URL for the public site.
 * One page of drawn sections, each a Ground in its own colour that rises over
 * the one before. The FAQ carries the newsletter; the footer closes the page.
 */
/** The share card's size: `landing.home.image` is drawn at 1200×630, as the OG route's cards are. */
const SHARE_CARD = { width: 1200, height: 630 };

export async function generateHomeMetadata() {
  const meta = Meta.generate({
    title: landing.home.title,
    description: landing.home.description,
    baseURL: baseURL,
    path: landing.home.path,
    canonical: landing.home.canonical,
    image: landing.home.image,
    robots: landing.home.robots,
  });
  // Meta.generate names the image without its size; crawlers lay the card out
  // sooner when og:image:width and og:image:height say it.
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      images: meta.openGraph.images.map((image) => ({ ...image, ...SHARE_CARD })),
    },
  };
}

export function HomeContent() {
  return (
    <Column fillWidth overflowX="clip">
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={landing.home.title}
        description={landing.home.description}
        path={landing.home.path}
      />
      <Hero />
      <Purpose />
      <Impact />
      <WaysToSupport />
      <Trail />
      <VolunteerWall />
      <Statement />
      <Faq />
    </Column>
  );
}
