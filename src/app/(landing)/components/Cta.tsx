import { PrismGlow } from "@/components/effects/PrismGlow";
import { Button, Column, Heading, Row, Text } from "@once-ui-system/core";
import { getLocale } from "@/lib/i18n/server";
import { labelsFor } from "@/lib/i18n";
import { landingLabels } from "@/content/landing/labels";

/** The theme's own colours, so a rebrand in once-ui.config.js carries here too. */
const PRISM = [
  "var(--brand-background-strong)",
  "var(--brand-on-background-weak)",
  "var(--accent-on-background-weak)",
];

export const Cta = async () => {
  const t = labelsFor(landingLabels, await getLocale());
  const { cta } = t;
  return (
    <Row fillWidth horizontal="center" paddingX="l" s={{ paddingX: "16" }}>
      <Column
        maxWidth="l"
        fillWidth
        center
        gap="24"
        paddingX="l"
        paddingY="104"
        radius="xl"
        border="neutral-alpha-weak"
        overflow="hidden"
        align="center"
      >
        <PrismGlow
          position="absolute"
          top="0"
          left="0"
          count={8}
          angle={-18}
          spread={16}
          clearance={0.6}
          blur={0.85}
          intensity={0.8}
          colors={PRISM}
        />
        <Column zIndex={1} gap="16" horizontal="center" maxWidth="s">
          <Heading as="h2" textVariant="display-strong-m" wrap="balance" data-exclude-nav>
            {cta.title}
          </Heading>
          <Text textVariant="body-default-l" onBackground="neutral-medium" wrap="balance">
            {cta.description}
          </Text>
        </Column>
        <Row zIndex={1} gap="12" s={{ direction: "column" }}>
          <Button id="cta-button" href={cta.primaryHref} arrowIcon>
            {cta.primaryCta}
          </Button>
          <Button variant="secondary" href={cta.secondaryHref}>
            {cta.secondaryCta}
          </Button>
        </Row>
      </Column>
    </Row>
  );
};
