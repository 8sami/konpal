import {
  Column,
  parseSidebarCookie,
  Row,
  SidebarProvider,
  SkipLink,
  sidebarCookieName,
} from "@once-ui-system/core";
import { cookies } from "next/headers";
import Script from "next/script";
import { chirioUrl, feedbackBoard, feedbackBoardUrl, isFeedbackConfigured } from "@/lib/feedback/chirio";
import { isAuthConfigured } from "@/lib/auth/config";
import { Header, Sidebar } from "./components";
import { AccountSettingsProvider } from "./components/account/AccountSettings";
import { NewsletterSettle } from "./components/NewsletterSettle";

/** The cookie the sidebar keeps its width and fold in (see Sidebar.tsx). */
const SIDEBAR_KEY = "stack-product";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const feedback = isFeedbackConfigured() ? { boardUrl: feedbackBoardUrl() } : null;
  // In development without a key, Help shows how to set feedback up.
  const feedbackSetup = !feedback && process.env.NODE_ENV !== "production";
  // Read on the server, so the first paint has the width and fold the person
  // left it at instead of the default and a jump.
  const saved = parseSidebarCookie((await cookies()).get(sidebarCookieName(SIDEBAR_KEY))?.value);
  return (
    // Account settings open in a dialog over any page (?settings=profile).
    <AccountSettingsProvider>
    {/* mobileBelow false: phones keep the top bar and its menu drawer (Header),
        not the sidebar as a drawer. */}
    <SidebarProvider
      persist={SIDEBAR_KEY}
      defaultWidth={saved.width ?? 240}
      // Open with labels and the workspace on a first visit, so the current
      // page reads by name; ⌘B or the dock button folds it to the icon rail,
      // which the cookie then keeps.
      defaultCollapsed={saved.collapsed ?? false}
      minWidth={224}
      maxWidth={360}
      mobileBelow={false}
    >
      <Row fill flex={1}>
        <SkipLink />
        {/* Aveiro's sidebar, full height on the left: the workspace on top,
          the places, then Help and the account at the foot. No top bar on a
          wide screen; phones get the top bar instead. */}
        <Sidebar
          avatar="/images/lorant.jpg"
          feedback={feedback}
          feedbackSetup={feedbackSetup}
          s={{ hide: true }}
          position="sticky"
          top="0"
          style={{ height: "100dvh" }}
        />
        <Column fill horizontal="center" flex={1} minWidth="0">
          <NewsletterSettle />
          <Row fillWidth hide s={{ hide: false }}>
            <Header avatar="/images/lorant.jpg" feedback={feedback} feedbackSetup={feedbackSetup} />
          </Row>
          <Row fill paddingRight="8" paddingTop="8" s={{ paddingX: "0", paddingTop: "0" }}>
            <Row fill horizontal="center" topRadius="l" overflow="hidden">
              <Row
                height="calc(100dvh - var(--static-space-8))"
                s={{ paddingX: "16", height: "calc(100dvh - var(--static-space-56))" }}
                overflowY="auto"
                horizontal="center"
                topRadius="l"
                paddingX="l"
                fillWidth
                background="surface"
              >
                <Column
                  as="main"
                  id="main"
                  fillWidth
                  maxWidth="xl"
                  gap="m"
                  paddingY="32"
                  s={{ paddingY: "24" }}
                  fitHeight
                >
                  {children}
                </Column>
              </Row>
            </Row>
          </Row>
          {/* Bug reports and ideas, posted to the app's board on Chirio as the
            signed-in user. Help's Feedback and What's new (and the phone's
            top bar) open it in a drawer (FeedbackButtons), so the widget
            draws no button. In demo mode there is no user to name, so the
            widget posts anonymously (asking for an email, if the board
            allows that). */}
          {feedback && (
            <Script
              src={`${chirioUrl()}/board-widget.js`}
              data-board={feedbackBoard()}
              data-token-url={isAuthConfigured() ? "/api/feedback-token" : undefined}
              data-launcher="false"
              strategy="afterInteractive"
            />
          )}
        </Column>
      </Row>
    </SidebarProvider>
    </AccountSettingsProvider>
  );
}
