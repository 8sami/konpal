"use client";

import { Button, Column, Heading, Row } from "@once-ui-system/core";
import { useAccountSettings } from "../../../components/account/AccountSettings";
import { Organization } from "./components/Organization";

/**
 * The organization's settings. The person's own (profile, account, security,
 * appearance) open in the Account settings dialog; old `?tab=` links do too.
 */
export default function SettingsClient() {
  const openAccount = useAccountSettings();
  return (
    <Column fillWidth gap="m">
        <Row fillWidth vertical="center" horizontal="between" gap="16" wrap>
          <Heading textVariant="display-strong-s">Organization settings</Heading>
          <Button size="s" variant="secondary" prefixIcon="person" label="Account settings" onClick={() => openAccount()} />
        </Row>
        <Organization />
    </Column>
  );
}
