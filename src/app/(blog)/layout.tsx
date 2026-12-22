import { Column, SkipLink } from "@once-ui-system/core";
import "@/app/(landing)/components/landing.css";
import { Banner, Footer, Header } from "@/app/(landing)/components";

/**
 * Blog shell. With the landing surface the blog wears the marketing site's
 * banner, header and footer, so /blog reads as part of the same site. A
 * composition without landing swaps this import for the blog's own slim
 * header and footer (see the landing manifest's absentTransforms).
 */
export default function BlogLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <SkipLink />
      {/* Above the header's fade, below overlays (Drawer and Dialog sit at 9). */}
      <Banner zIndex={3} />
      <Header />
      <Column as="main" id="main" fillWidth horizontal="center" flex={1} paddingTop="m" paddingBottom="160">
        {children}
      </Column>
      <Footer />
    </>
  );
}
