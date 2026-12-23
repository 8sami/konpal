import { type Partner, impactStats, partners } from "@/content/landing/impact";
import { landingLabels } from "@/content/landing/labels";
import { labelsFor } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";
import { Column, Heading, Media, Row, SmartLink, Text } from "@once-ui-system/core";
import { CountFx } from "@once-ui-system/fx";
import { Ground } from "./Ground";
import { Ridge } from "./artwork/Ridge";

function PartnerMark({ partner }: { partner: Partner }) {
  const mark = partner.logo ? (
    <Media alt={partner.name} height="2rem" objectFit="contain" src={partner.logo} />
  ) : (
    <Text textVariant="heading-strong-m">{partner.name}</Text>
  );

  return partner.href ? (
    <SmartLink href={partner.href} unstyled>
      {mark}
    </SmartLink>
  ) : (
    mark
  );
}

/**
 * Konpal's numbers and the organizations it plants with. Both come from
 * src/content/landing/impact.ts, the seam where Supabase data will plug in.
 */
export async function Impact() {
  const { impact } = labelsFor(landingLabels, await getLocale());

  return (
    <Ground
      artwork={<Ridge shape="rolling" />}
      aria-labelledby="impact-title"
      ground="ivory"
      id="impact"
      paddingBottom="12rem"
      paddingTop="64"
    >
      <Row
        fillWidth
        gap="40"
        horizontal="between"
        m={{ direction: "column", horizontal: "start", vertical: "start" }}
        vertical="center"
      >
        <Heading
          as="h2"
          id="impact-title"
          onBackground="brand-medium"
          textVariant="display-strong-l"
        >
          {impact.title}
        </Heading>
        <Row className="stat-cluster">
          {impactStats.map((stat) => (
            <Column center className={`stat stat-${stat.key}`} key={stat.key}>
              <Text textVariant="display-strong-xl">
                {stat.prefix}
                <CountFx value={stat.value} duration={800} separator="," />
                {stat.suffix}
              </Text>
              <Text align="center" textVariant="label-strong-l">
                {stat.label}
              </Text>
            </Column>
          ))}
        </Row>
      </Row>
      {partners.length > 0 && (
        <Row fillWidth gap="32" vertical="center" wrap>
          <Text onBackground="neutral-medium" textVariant="label-strong-m">
            {impact.partnersLabel}
          </Text>
          {partners.map((partner) => (
            <PartnerMark key={partner.name} partner={partner} />
          ))}
        </Row>
      )}
    </Ground>
  );
}
