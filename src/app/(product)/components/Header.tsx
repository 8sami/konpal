"use client";

import { HelpMenu } from "@once-ui-system/blocks";
import { Drawer, IconButton, Nav, NavItem, NavSection, Row } from "@once-ui-system/core";
import type React from "react";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { AccountMenu } from "./AccountMenu";
import { DOCS_URL, ProductNav } from "./Sidebar";
import { WorkspaceMenu } from "./WorkspaceMenu";
import { useOrg } from "@/components/OrgProvider";
import { DEMO_ORG_SLUG } from "@/lib/orgs/types";

// Feedback loads only where it is set up: an app without a Chirio key never
// downloads it.
const FeedbackButtons = dynamic(() => import("./FeedbackButtons").then((mod) => mod.FeedbackButtons));
const FeedbackSetup = dynamic(() => import("./FeedbackSetup").then((mod) => mod.FeedbackSetup));

interface HeaderProps {
  avatar?: string;
}

const feedbackLabels = {
  feedback: "Feedback",
  changelog: "What's new",
  openBoard: "Open the board",
  close: "Close",
};

/**
 * The phone's top bar: the menu, the workspace, feedback and the account. A
 * wide screen has no top bar: the sidebar carries the workspace, Help and the
 * account, as in Aveiro. The menu opens the product's places in a drawer.
 */
const Header: React.FC<
  HeaderProps & {
    /** The app's board on Chirio, when the feedback widget is set up. */
    feedback?: { boardUrl: string } | null;
    /** In development without a Chirio key: how to switch feedback on. */
    feedbackSetup?: boolean;
  }
> = ({ avatar, feedback, feedbackSetup }) => {
  const { slug } = useOrg();
  // The URL segment decides the tenant: links are built from it, not from
  // the loaded organization, which is null until /api/orgs answers.
  const org = slug ?? DEMO_ORG_SLUG;
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // A link in the drawer moves to its page; the drawer closes behind it.
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs on navigation
  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <Row
      as="header"
      fillWidth
      minHeight="56"
      background="page"
      vertical="center"
      horizontal="between"
      paddingX="12"
      gap="8"
    >
      <IconButton
        icon="menu"
        size="m"
        variant="tertiary"
        aria-label="Menu"
        onClick={() => setMenuOpen(true)}
      />
      <Row flex={1} minWidth="0" maxWidth="16rem">
        <WorkspaceMenu />
      </Row>
      <Row vertical="center" gap="4">
        {feedback && (
          <Row vertical="center" gap="4">
            {/* One labelled Help menu instead of a lightbulb and a megaphone. */}
            <FeedbackButtons
              boardUrl={feedback.boardUrl}
              labels={feedbackLabels}
              render={(controls) => (
                <HelpMenu
                  onFeedback={() => controls.show("new")}
                  onChangelog={() => controls.show("changelog")}
                  unread={controls.unread}
                  docs={DOCS_URL}
                  placement="bottom-end"
                />
              )}
            />
          </Row>
        )}
        {!feedback && feedbackSetup && <FeedbackSetup />}
        <AccountMenu avatar={avatar} org={org} />
      </Row>
      <Drawer open={menuOpen} onClose={() => setMenuOpen(false)} side="left" size="s" title="Menu">
        <Nav density="compact" gap="4" aria-label="Product">
          <ProductNav />
          <NavSection label="Help">
            <NavItem icon="book" label="Docs" href={DOCS_URL} />
          </NavSection>
        </Nav>
      </Drawer>
    </Row>
  );
};

export { Header };
