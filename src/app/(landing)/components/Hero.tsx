import { PrismGlow } from "@/components/effects/PrismGlow";
import {
  Button,
  Column,
  Heading,
  Row,
  SmartLink,
  Text,
} from "@once-ui-system/core";
import { getLocale } from "@/lib/i18n/server";
import { labelsFor } from "@/lib/i18n";
import { landingLabels } from "@/content/landing/labels";

/** The theme's own colours, so a rebrand in once-ui.config.js carries here too. */
const PRISM = [
  "var(--brand-background-strong)",
  "var(--brand-on-background-weak)",
  "var(--accent-on-background-weak)",
];

export async function Hero({ ...flex }: React.ComponentProps<typeof Column>) {
  const t = labelsFor(landingLabels, await getLocale());
  const { hero } = t;
  return (
    <Column fillWidth horizontal="center" gap="64" {...flex}>
      <PrismGlow
        position="absolute"
        top="0"
        left="0"
        fillWidth
        height="48rem"
        count={9}
        angle={-16}
        spread={16}
        clearance={0.6}
        blur={0.85}
        intensity={0.85}
        colors={PRISM}
        pointerEvents="none"
        style={{
          maskImage: "linear-gradient(to bottom, transparent, black 20%, black 55%, transparent)",
        }}
      />
      <Column maxWidth="s" horizontal="center" align="center" gap="24" zIndex={1}>
        <Heading as="h1" textVariant="display-strong-l" wrap="balance">
          {hero.title} <Text onBackground="neutral-weak">{hero.titleMuted}</Text>
        </Heading>
        <Text textVariant="body-default-xl" onBackground="neutral-medium" wrap="balance">
          {hero.description}
        </Text>
        <Row gap="12" horizontal="center" paddingTop="8" s={{ direction: "column" }}>
          <Button id="hero-cta" href={hero.primaryHref} arrowIcon>
            {hero.primaryCta}
          </Button>
          <Button variant="secondary" href={hero.secondaryHref}>
            {hero.secondaryCta}
          </Button>
        </Row>
      </Column>
    </Column>
  );
}
