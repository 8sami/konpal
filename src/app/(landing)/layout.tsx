import "./components/landing.css";
import { Banner, Footer, Header } from "@/app/(landing)/components";
import { isAuthConfigured } from "@/lib/auth/config";
import { chirioUrl, feedbackBoard, isFeedbackConfigured } from "@/lib/feedback/chirio";
import { Column, SkipLink } from "@once-ui-system/core";
import Script from "next/script";

export default function RootLayout({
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
      <Column as="main" id="main" fillWidth horizontal="center" flex={1}>
        {children}
      </Column>
      <Footer />
      {/* Chirio's board widget, quiet: no button and nothing loaded up front.
          C puts the page in pin mode for someone signed in, when the board's
          pinFeedback switch is on; everyone else gets nothing. */}
      {isFeedbackConfigured() && isAuthConfigured() && (
        <Script
          src={`${chirioUrl()}/board-widget.js`}
          data-board={feedbackBoard()}
          data-token-url="/api/feedback-token"
          data-launcher="false"
          data-changelog="false"
          data-preload="false"
          strategy="lazyOnload"
        />
      )}
    </>
  );
}
