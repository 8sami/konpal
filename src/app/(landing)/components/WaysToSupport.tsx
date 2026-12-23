import { landingLabels } from "@/content/landing/labels";
import { labelsFor } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";
import { Button, Column, Grid, Heading, Icon, Media, Row, Tag, Text } from "@once-ui-system/core";
import { Ground } from "./Ground";
import { Ridge } from "./artwork/Ridge";

/** The plant on each packet, in the order of `support.tiers`. */
const plants = [
  { src: "/images/landing/leaf.webp", className: "packet-leaf" },
  { src: "/images/landing/sapling.webp", className: "packet-sapling" },
  { src: "/images/landing/vine-branch.webp", className: "packet-branch" },
] as const;

/** The ways to support Konpal, each on a seed packet. */
export async function WaysToSupport() {
  const { support } = labelsFor(landingLabels, await getLocale());

  return (
    <Ground
      artwork={<Ridge shape="gentle" trees="both" />}
      aria-labelledby="support-title"
      ground="forest"
      id="support"
      paddingBottom="160"
      paddingTop="80"
    >
      <Row
        fillWidth
        gap="24"
        horizontal="between"
        m={{ direction: "column", horizontal: "start", vertical: "start" }}
        vertical="end"
      >
        <Heading as="h2" id="support-title" textVariant="display-strong-l">
          {support.title}
        </Heading>
        <Column maxWidth={440}>
          <Text onBackground="neutral-medium" textVariant="body-default-l">
            {support.description}
          </Text>
        </Column>
      </Row>
      <Grid columns="3" fillWidth gap="32" m={{ columns: "1" }}>
        {support.tiers.map((tier, index) => {
          const plant = plants[index % plants.length] ?? plants[0];

          return (
            <Column
              as="article"
              className={`packet ${plant.className}`}
              key={tier.name}
              theme="light"
            >
              <Row center className="packet-window" fillWidth>
                <div className="packet-plant">
                  <Media
                    alt=""
                    fillWidth
                    objectFit="contain"
                    height="100%"
                    sizes="24rem"
                    src={plant.src}
                  />
                </div>
              </Row>
              <Column fill gap="20" padding="24">
                <Row fillWidth gap="12" horizontal="between" vertical="center" wrap>
                  <Heading as="h3" textVariant="display-strong-s">
                    {tier.name}
                  </Heading>
                  <Text textVariant="heading-strong-m">
                    {tier.price}
                    {tier.priceSuffix && ` ${tier.priceSuffix}`}
                  </Text>
                </Row>
                {tier.popular && (
                  <Row>
                    <Tag label={support.popularBadge} tone="brand" />
                  </Row>
                )}
                <Column as="ul" gap="12" flex={1}>
                  {tier.features.map((feature) => (
                    <Row as="li" gap="12" key={feature} vertical="center">
                      <Icon name="check" size="xs" />
                      <Text textVariant="body-default-m">{feature}</Text>
                    </Row>
                  ))}
                </Column>
                <Button arrowIcon data-border="rounded" fillWidth href={tier.href} size="l">
                  {tier.cta}
                </Button>
              </Column>
            </Column>
          );
        })}
      </Grid>
    </Ground>
  );
}
