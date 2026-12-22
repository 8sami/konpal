"use client";

import {
  Avatar,
  Background,
  Button,
  Column,
  Dropdown,
  Feedback,
  Icon,
  Line,
  NavItem,
  Option,
  Text,
  User,
} from "@once-ui-system/core";
import type React from "react";
import { useRouter } from "next/navigation";
import { useAccountSettings } from "./account/AccountSettings";
import { useUser } from "@/components/UserProvider";
import { orgPath } from "@/lib/orgs/types";
import { isAuthConfigured } from "@/lib/auth/config";

const closeOverlay = () => {
  setTimeout(() => {
    const event = new MouseEvent('mousedown', {
      bubbles: true,
      cancelable: true,
      view: window
    });
    document.dispatchEvent(event);
  }, 0);
};

const initials = (name: string) => name.slice(0, 2).toUpperCase();

/**
 * The account menu: the avatar in the phone's top bar, and on a wide screen a
 * row at the foot of the sidebar (`rail`), Aveiro's, that opens the menu
 * beside the sidebar on hover.
 */
const AccountMenu: React.FC<{ avatar?: string; org: string; rail?: boolean }> = ({
  avatar,
  org,
  rail,
}) => {
  const router = useRouter();
  const openAccount = useAccountSettings();
  const { profile, userEmail, loading, error, refresh } = useUser();
  // Signed in but the profile has not arrived: placeholders, not demo data.
  const waiting = loading && !profile;

  // Real profile data when signed in (an empty avatar until they upload one);
  // the avatar prop keeps demo mode working
  const displayAvatar = profile ? profile.avatar_url || undefined : avatar;
  const displayName = profile ? profile.username || userEmail || "Account" : "Account";
  const displaySubline = profile?.username ? userEmail : null;

  const handleLogout = async () => {
    closeOverlay();
    // The auth client (and the provider's SDK behind it) loads on the way
    // out, not with the shell: nothing else on a dashboard page needs it.
    if (isAuthConfigured()) await (await import("@/lib/auth/client")).signOut();
    router.push("/auth");
  };

  const menu = (
    <Column paddingTop="24" minWidth="14rem">
      <Background
        position="absolute"
        left="0"
        right="0"
        top="0"
        bottom="0"
        gradient={{
          display: true,
          x: 0,
          y: "-50%",
          colorStart: "brand-background-strong",
          colorEnd: "static-transparent",
        }}
      />
      <Background
        position="absolute"
        left="0"
        right="0"
        top="0"
        bottom="0"
        gradient={{
          display: true,
          x: "100%",
          y: "-50%",
          colorStart: "accent-background-strong",
          colorEnd: "static-transparent",
        }}
      />
      <Column fillWidth horizontal="center" gap="2">
        <Avatar size="4rem" src={displayAvatar} marginBottom="16" />
        <Text textVariant="heading-strong-s">{displayName}</Text>
        {displaySubline && (
          <Text marginBottom="12" textVariant="label-default-s" onBackground="neutral-weak">
            {displaySubline}
          </Text>
        )}
      </Column>
      {error && (
        <Column fillWidth paddingX="8" paddingBottom="8">
          <Feedback tone="danger" description={error}>
            <Button size="s" variant="secondary" label="Retry" onClick={() => void refresh()} />
          </Feedback>
        </Column>
      )}
      <Column fillWidth padding="4" gap="2">
        <Option prefix={<Icon onBackground="neutral-weak" size="s" name="person" />} label="Account settings" value="account" onClick={() => { closeOverlay(); openAccount(); }} />
        <Option prefix={<Icon onBackground="neutral-weak" size="s" name="settings" />} label="Organization settings" value="settings" href={orgPath(org, "/settings")} onClick={closeOverlay} />
      </Column>
      <Line />
      <Column fillWidth padding="4" gap="2">
        <Option prefix={<Icon onBackground="neutral-weak" size="s" name="logout" />} label="Log out" value="logout" onClick={() => void handleLogout()} />
      </Column>
    </Column>
  );

  if (rail) {
    return (
      <Dropdown
        fillWidth
        openOn="hover"
        placement="right-end"
        trigger={
          <NavItem
            label={displayName}
            prefix={
              displayAvatar ? (
                <Avatar size="xs" src={displayAvatar} loading={waiting} />
              ) : (
                <Avatar size="xs" value={initials(displayName)} loading={waiting} />
              )
            }
          />
        }
      >
        {menu}
      </Dropdown>
    );
  }

  return (
    <User
      avatarProps={{
        empty: !displayAvatar,
        src: displayAvatar,
        loading: waiting,
      }}
      dropdown={menu}
    />
  );
};

export { AccountMenu };
