"use client";

import {
  SettingsDialog,
  type SettingsDialogSection,
  StylePanel,
  useSettingsDialog,
} from "@once-ui-system/blocks";
import { useSearchParams } from "next/navigation";
import { type ReactNode, Suspense, createContext, useContext, useEffect } from "react";
import { General } from "./General";
import { NewsletterSettings } from "./Newsletter";
import { ProfileSettings } from "./Profile";
import { Security } from "./Security";

const OpenContext = createContext<(section?: string) => void>(() => {});

/** Opens Account settings over the current page, on a section when one is named. */
export function useAccountSettings() {
  return useContext(OpenContext);
}

const sections: SettingsDialogSection[] = [
  {
    value: "profile",
    label: "Profile",
    icon: "person",
    keywords: ["photo", "avatar", "username", "bio"],
    content: <ProfileSettings />,
  },
  {
    value: "account",
    label: "Account",
    icon: "email",
    keywords: ["name", "email"],
    content: <General />,
  },
  {
    value: "security",
    label: "Security",
    icon: "security",
    keywords: ["password", "sessions", "sign in"],
    content: <Security />,
  },
  {
    value: "email",
    label: "Emails",
    icon: "email",
    keywords: ["newsletter", "subscribe", "unsubscribe", "marketing"],
    content: <NewsletterSettings />,
  },
  {
    value: "appearance",
    label: "Appearance",
    icon: "style",
    group: "app",
    keywords: ["theme", "dark", "light", "style"],
    content: <StylePanel />,
  },
];

/**
 * A link to `?settings=` on a page that is already open (a client-side
 * navigation) changes the address without a popstate, which is all the
 * dialog listens to: open it here.
 */
function SettingsUrlSync({
  open,
  openSettings,
}: { open: boolean; openSettings: (section?: string) => void }) {
  const asked = useSearchParams().get("settings");
  useEffect(() => {
    if (asked !== null && !open) openSettings(asked || undefined);
  }, [asked, open, openSettings]);
  return null;
}

/**
 * The person's own settings (profile, account, security, appearance) in core's
 * SettingsDialog, over whichever page they are on. The open section lives in
 * the address (`?settings=security`), so links and `/profile` open it.
 * Organization settings stay on their page at /app/[org]/settings.
 */
export function AccountSettingsProvider({ children }: { children: ReactNode }) {
  const settings = useSettingsDialog();
  return (
    <OpenContext.Provider value={settings.openSettings}>
      {children}
      <Suspense fallback={null}>
        <SettingsUrlSync open={settings.open} openSettings={settings.openSettings} />
      </Suspense>
      <SettingsDialog {...settings.dialogProps} title="Account settings" sections={sections} />
    </OpenContext.Provider>
  );
}
