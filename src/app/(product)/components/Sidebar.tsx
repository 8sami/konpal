"use client";

import type { IconName } from "@once-ui-system/core";
import {
  Column,
  Dropdown,
  Icon,
  Kbar,
  Nav,
  NavGroup,
  NavSection,
  NavItem,
  Option,
  Row,
  Sidebar as SidebarFrame,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarTrigger,
  selectNavHref,
  Text,
} from "@once-ui-system/core";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { kbar } from "@/content";
import { useOrg } from "@/components/OrgProvider";
import { DEMO_ORG_SLUG, orgPath } from "@/lib/orgs/types";
import { AccountMenu } from "./AccountMenu";
import { WorkspaceMenu } from "./WorkspaceMenu";

// Feedback loads only where it is set up: an app without a Chirio key never
// downloads it.
const FeedbackButtons = dynamic(() => import("./FeedbackButtons").then((mod) => mod.FeedbackButtons));
const FeedbackSetup = dynamic(() => import("./FeedbackSetup").then((mod) => mod.FeedbackSetup));

interface SidebarProps extends Omit<React.ComponentProps<typeof SidebarFrame>, "children"> {
  /** Demo mode's avatar for the account row. */
  avatar?: string;
  /** The app's board on Chirio, when the feedback widget is set up. */
  feedback?: { boardUrl: string } | null;
  /** In development without a Chirio key: how to switch feedback on. */
  feedbackSetup?: boolean;
}

/**
 * The product navigation as data. `subPath` is relative to the current
 * organization — every entry here is org-scoped, so the slug is applied in
 * one place below rather than written into each link.
 *
 * The resolved href is what the current-page match runs on: `selectNavHref`
 * picks the longest href that prefixes the path, so a nested route lights
 * its section up and a sibling never does. Entries without a `subPath` are
 * placeholders for routes the app has not built yet — the template shows
 * the shape, not a finished product.
 */
type Entry = {
  label: string;
  subPath?: string;
  /** A page outside the org's routes that still belongs to it (the API surface's console). */
  href?: (org: string) => string;
  icon?: IconName;
  indicator?: boolean;
};

const home: Entry[] = [
  { label: "Dashboard", subPath: "", icon: "home" },
  { label: "Analytics", subPath: "/analytics", icon: "trend" },
  { label: "Reports", icon: "pages", indicator: true },
];

const manage: Entry[] = [
  { label: "Users", subPath: "/users" },
  { label: "Roles" },
  { label: "Permissions" },
];

const projects: Entry[] = [{ label: "Overview" }, { label: "My projects" }];

/**
 * The top links are where people spend the day; everything behind them sits
 * in groups that fold away, so the sidebar stays short as the app grows. In
 * the folded rail a group is its icon, and its rows open in a menu beside it.
 */
const groups: { key: string; label: string; icon: IconName; entries: Entry[] }[] = [
  { key: "manage", label: "Manage", icon: "organization", entries: manage },
  { key: "projects", label: "Projects", icon: "folder", entries: projects },
];

/** The template's documentation, in Help and the phone's menu. */
export const DOCS_URL = "https://stack.once-ui.com/docs";

/**
 * The product's places for the current workspace and page, as Nav rows: the
 * sidebar draws them on a wide screen, the phone's menu drawer (Header) on a
 * narrow one, from this one list.
 */
export function ProductNav() {
  const pathname = usePathname() ?? "";
  // The URL segment, not the loaded organization: the nav has to render on
  // the first paint and in demo mode, both of which happen before — or
  // entirely without — the org list arriving.
  const { slug } = useOrg();
  const org = slug ?? DEMO_ORG_SLUG;

  const entries = [...home, ...manage, ...projects];
  const hrefOf = (entry: Entry) =>
    entry.href ? entry.href(org) : entry.subPath === undefined ? undefined : orgPath(org, entry.subPath);
  const matched = selectNavHref(
    pathname,
    entries.flatMap((entry) => {
      const href = hrefOf(entry);
      return href ? [href] : [];
    }),
  );
  // The dashboard's href is the org root, which prefixes every org page: it
  // lights up only on itself, not on pages the nav doesn't list (Settings).
  const orgRoot = orgPath(org, "");
  const current = matched === orgRoot && pathname.replace(/\/$/, "") !== orgRoot ? null : matched;

  const item = (entry: Entry, withIcon: boolean) => {
    const href = hrefOf(entry);
    return (
      <NavItem
        key={entry.label}
        href={href}
        icon={withIcon ? entry.icon : undefined}
        label={entry.label}
        indicator={entry.indicator}
        selected={href !== undefined && href === current}
      />
    );
  };

  // The group holding the current page opens itself; the rest keep whatever
  // the person left them at.
  const routeGroup = groups.find((group) =>
    group.entries.some((entry) => {
      const href = hrefOf(entry);
      return href !== undefined && href === current;
    }),
  )?.key;
  const [open, setOpen] = useState<Record<string, boolean>>(
    routeGroup ? { [routeGroup]: true } : {},
  );
  useEffect(() => {
    if (routeGroup) setOpen((state) => ({ ...state, [routeGroup]: true }));
  }, [routeGroup]);

  return (
    <>
      {home.map((entry) => item(entry, true))}
      <NavSection label="Workspace">
        {groups.map((group) => (
          <NavGroup
            key={group.key}
            label={group.label}
            icon={group.icon}
            selected={group.key === routeGroup}
            open={!!open[group.key]}
            onOpenChange={() => setOpen((state) => ({ ...state, [group.key]: !state[group.key] }))}
          >
            {group.entries.map((entry) => item(entry, false))}
          </NavGroup>
        ))}
      </NavSection>
    </>
  );
}

/** The narrowest the sidebar opens to, in pixels: its header and foot are laid out at it. */
const RAIL_OPEN_MIN = 224;

/**
 * Keeps the hover-opened rail open while one of its menus is open. A menu
 * renders in a portal outside the rail, so when it takes focus the rail's
 * blur handler sees focus leave and folds it under the pointer. A blur into a
 * dropdown stops here, before it reaches the rail (Aveiro's, as is).
 */
function HoldOpenForMenus({ children }: { children: React.ReactNode }) {
  return (
    <Column
      fillWidth
      gap="4"
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (next instanceof Element && next.closest('[data-role="dropdown-portal"]')) {
          event.stopPropagation();
        }
      }}
    >
      {children}
    </Column>
  );
}

/** An icon with a small dot on its corner, which a folded NavItem still shows. */
function DotIcon({ name, dot }: { name: IconName; dot: boolean }) {
  return (
    <Row vertical="center">
      <Icon name={name} size="xs" onBackground="neutral-weak" />
      {dot ? (
        <Row
          position="absolute"
          top="0"
          right="0"
          width="8"
          height="8"
          radius="full"
          solid="brand-strong"
        />
      ) : null}
    </Row>
  );
}

const feedbackLabels = {
  feedback: "Feedback",
  changelog: "What's new",
  openBoard: "Open the board",
  close: "Close",
};

/** What the feedback slice hands Help: its options, when it is set up. */
type HelpControls = {
  show?: (which: "new" | "changelog") => void;
  unread?: boolean;
  setup?: () => void;
};

/** Help: Feedback and What's new (with Chirio), the docs, and Search and jump. */
function HelpMenu({
  feedback,
  feedbackSetup,
  onSearch,
  modifier,
}: Pick<SidebarProps, "feedback" | "feedbackSetup"> & {
  onSearch: () => void;
  modifier: string;
}) {
  const menu = (controls: HelpControls = {}) => (
    <Dropdown
      fillWidth
      openOn="hover"
      placement="right-end"
      trigger={<NavItem label="Help" prefix={<DotIcon name="help" dot={!!controls.unread} />} />}
    >
      <Column padding="4" gap="2" minWidth="14rem">
        {controls.show && (
          <>
            <Option
              value="feedback"
              prefix={<Icon onBackground="neutral-weak" size="s" name="lightbulb" />}
              label={feedbackLabels.feedback}
              onClick={() => controls.show?.("new")}
            />
            <Option
              value="changelog"
              prefix={<Icon onBackground="neutral-weak" size="s" name="megaphone" />}
              label={feedbackLabels.changelog}
              suffix={
                controls.unread ? (
                  <Row width="8" height="8" radius="full" solid="brand-strong" />
                ) : undefined
              }
              onClick={() => controls.show?.("changelog")}
            />
          </>
        )}
        {controls.setup && (
          <Option
            value="feedback-setup"
            prefix={<Icon onBackground="neutral-weak" size="s" name="lightbulb" />}
            label="Set up feedback"
            onClick={controls.setup}
          />
        )}
        <Option
          value="docs"
          prefix={<Icon onBackground="neutral-weak" size="s" name="book" />}
          label="Docs"
          href={DOCS_URL}
        />
        <Option
          value="search"
          prefix={<Icon onBackground="neutral-weak" size="s" name="search" />}
          label="Search"
          suffix={
            <Text textVariant="label-default-xs" onBackground="neutral-weak">
              {modifier}+K
            </Text>
          }
          onClick={onSearch}
        />
      </Column>
    </Dropdown>
  );
  // The board's drawer sits beside the menu, not in it, so it stays open
  // once the menu closes.
  if (feedback) {
    return <FeedbackButtons boardUrl={feedback.boardUrl} labels={feedbackLabels} render={menu} />;
  }
  if (feedbackSetup) return <FeedbackSetup render={(setup) => menu({ setup })} />;
  return menu();
}

const Sidebar: React.FC<SidebarProps> = ({ avatar, feedback, feedbackSetup, ...frame }) => {
  const { slug } = useOrg();
  const org = slug ?? DEMO_ORG_SLUG;
  // Search and jump: ⌘K anywhere, or Help's entry.
  const [searching, setSearching] = useState(false);
  const [modifier, setModifier] = useState("Ctrl");
  useEffect(() => setModifier(/Mac/i.test(navigator.platform) ? "⌘" : "Ctrl"), []);

  // Aveiro's sidebar, the one the sibling apps share: core's Sidebar folded
  // to an icon rail that opens over the page with labels while hovered, so
  // nothing beside it moves. The workspace sits on top, the places in the
  // middle, Help and the account at the foot; there is no top bar. The dock
  // button beside the workspace, ⌘B or a drag on its edge keeps it open
  // beside the page at the width the person likes, which a cookie keeps.
  // Phones get the top bar and its menu drawer (Header), so the layout hides
  // this below `s`.
  return (
    <SidebarFrame aria-label="Workspace" collapsible="rail" expandOnHover {...frame}>
      <SidebarHeader>
        {/* As wide as the open sidebar, so while folded the header clips to
            the workspace's mark and the dock button only shows once it opens. */}
        <Row fillWidth minWidth={RAIL_OPEN_MIN} gap="4" vertical="center">
          <Column flex={1} minWidth={0}>
            <Nav density="compact" gap="4" aria-label="Workspace switcher">
              <HoldOpenForMenus>
                <WorkspaceMenu rail />
              </HoldOpenForMenus>
            </Nav>
          </Column>
          <SidebarTrigger icon="sidebar" />
        </Row>
      </SidebarHeader>
      <SidebarContent>
        <Nav density="compact" gap="4" aria-label="Product">
          <HoldOpenForMenus>
            <ProductNav />
          </HoldOpenForMenus>
        </Nav>
      </SidebarContent>
      <SidebarFooter>
        <Nav density="compact" gap="4" aria-label="Help and account">
          <HoldOpenForMenus>
            <HelpMenu
              feedback={feedback}
              feedbackSetup={feedbackSetup}
              onSearch={() => setSearching(true)}
              modifier={modifier}
            />
            <AccountMenu avatar={avatar} org={org} rail />
          </HoldOpenForMenus>
        </Nav>
      </SidebarFooter>
      <Kbar items={kbar(org)} open={searching} onOpenChange={setSearching} />
    </SidebarFrame>
  );
};

export { Sidebar };
