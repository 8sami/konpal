import { Button, Column, Heading, Logo, Row, Text } from "@once-ui-system/core";
import { TREE_GOAL, impactStats } from "@/content/landing/impact";
import { landingLabels } from "@/content/landing/labels";
import { labelsFor } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";
import { schema } from "@/resources";
import { Ground } from "./Ground";
import { HopeTree } from "./artwork/HopeTree";
import { FarHill, NearHill } from "./artwork/Ridge";

/** The first screen: a tree with one leaf for every tree Konpal hopes to plant. */
export async function Hero() {
  const locale = await getLocale();
  const { hero } = labelsFor(landingLabels, locale);
  const format = new Intl.NumberFormat(locale);
  const planted = impactStats.find((stat) => stat.key === "trees")?.value ?? 0;
  const fill = (text: string) =>
    text.replace("{goal}", format.format(TREE_GOAL)).replace("{planted}", format.format(planted));

  return (
    <Ground
      artwork={
        <>
          <div aria-hidden="true" className="hero-sun" />
          <FarHill />
          <div className="hero-tree">
            <HopeTree goal={TREE_GOAL} label={fill(hero.treeAlt)} planted={planted} />
          </div>
          <NearHill />
          <Row
            position="absolute"
            top="32"
            left="0"
            fillWidth
            horizontal="center"
            paddingX="l"
            zIndex={1}
            s={{ paddingX: "16" }}
          >
            <Row maxWidth={1280}>
              <Logo
                alt={schema.name}
                href="/"
                size="m"
                wordmark="/trademarks/konpal-logo-white.png"
              />
            </Row>
          </Row>
        </>
      }
      aria-labelledby="hero-title"
      ground="sprout"
      minHeight="min(100svh, 52rem)"
      paddingBottom="var(--hero-foot)"
      paddingTop="104"
      vertical="center"
    >
      <Column gap="32" maxWidth="var(--hero-copy)">
        <Heading as="h1" id="hero-title" textVariant="display-strong-xl">
          {hero.title}
        </Heading>
        <Text textVariant="body-default-xl" wrap="balance">
          {hero.description}
        </Text>
        <Row gap="12" wrap>
          <Button
            id="hero-cta"
            data-border="rounded"
            hover="rise"
            href={hero.primaryHref}
            size="l"
            tone="accent"
          >
            {hero.primaryCta}
          </Button>
          <Button data-border="rounded" href={hero.secondaryHref} size="l" variant="glass">
            {hero.secondaryCta}
          </Button>
        </Row>
        <Column gap="8" paddingTop="16">
          <Text textVariant="body-default-m">{hero.legendLead}</Text>
          <Row gap="24" textVariant="label-strong-m" vertical="center" wrap>
            <Row gap="8" vertical="center">
              <span aria-hidden="true" className="legend-leaf legend-leaf-gold" />
              {fill(hero.legendPlanted)}
            </Row>
            <Row gap="8" vertical="center">
              <span aria-hidden="true" className="legend-leaf legend-leaf-green" />
              {fill(hero.legendGoal)}
            </Row>
          </Row>
        </Column>
      </Column>
    </Ground>
  );
}
