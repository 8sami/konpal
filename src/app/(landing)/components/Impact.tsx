import {
  Avatar,
  Background,
  Card,
  Column,
  Grid,
  Heading,
  HoverCard,
  Icon,
  Row,
  SmartLink,
  Text,
} from "@once-ui-system/core";
import { CountFx } from "@once-ui-system/fx";
import { getLocale } from "@/lib/i18n/server";
import { labelsFor } from "@/lib/i18n";
import { landingLabels } from "@/content/landing/labels";
import { impactStats, memorialVolunteers, partners } from "@/content/landing/impact";

/**
 * Impact band + volunteer memorial wall, combined so the whole section reads
 * as one stats surface (About6 block adapted). Stats, partners and memorial
 * entries come from src/content/landing/impact.ts — the seam where Supabase
 * data will plug in later.
 */
export const Impact = async ({ ...flex }: React.ComponentProps<typeof Column>) => {
  const t = labelsFor(landingLabels, await getLocale());
  const { impact } = t;

  return (
    <Column as="section" id="impact" fillWidth horizontal="center" borderY {...flex}>
      <Column fillWidth horizontal="center" paddingX="l">
        <Column maxWidth="m" borderX>
          <Background
            position="absolute"
            top="0"
            left="0"
            fill
            m={{ hide: true }}
            lines={{
              display: true,
              color: "neutral-alpha-weak",
              angle: -45,
              size: "4",
            }}
          />

          <Grid columns="3" m={{ columns: 1 }} fillWidth borderBottom>
            {impactStats.map((stat, index) => (
              <Column
                key={stat.key}
                fillWidth
                center
                paddingY="32"
                gap="8"
                background="page"
                borderRight={index < impactStats.length - 1 ? "neutral-alpha-weak" : undefined}
              >
                <Heading textVariant="display-strong-xs">
                  {stat.prefix}
                  <CountFx value={stat.value} duration={800} separator="," />
                  {stat.suffix}
                </Heading>
                <Text textVariant="label-default-s" onBackground="neutral-weak">
                  {stat.label}
                </Text>
              </Column>
            ))}
          </Grid>

          {partners.length > 0 && (
            <Row
              fillWidth
              horizontal="center"
              vertical="center"
              gap="24"
              paddingY="24"
              paddingX="32"
              borderBottom
              background="page"
              s={{ direction: "column", gap: "12" }}
            >
              <Text textVariant="label-default-s" onBackground="neutral-weak" wrap="nowrap">
                {impact.partnersLabel}
              </Text>
              <Row gap="16" vertical="center" wrap horizontal="center">
                {partners.map((partner) =>
                  partner.logo ? (
                    <SmartLink key={partner.name} href={partner.href ?? "#"} unstyled>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={partner.logo} alt={partner.name} style={{ height: "1.5rem" }} />
                    </SmartLink>
                  ) : (
                    <Row
                      key={partner.name}
                      paddingX="16"
                      paddingY="8"
                      radius="full"
                      border="neutral-alpha-medium"
                      background="neutral-alpha-weak"
                    >
                      <Text textVariant="label-default-s" onBackground="neutral-medium">
                        {partner.name}
                      </Text>
                    </Row>
                  ),
                )}
              </Row>
            </Row>
          )}

          <Row fillWidth m={{ direction: "column" }}>
            <Column flex={1}>
              <Column
                fillWidth
                paddingY="24"
                paddingX="32"
                background="page"
                borderBottom
                position="sticky"
                top="56"
                gap="8"
              >
                <Heading as="h2" textVariant="heading-strong-l">
                  {impact.wallTitle}
                </Heading>
                <Row vertical="center" gap="8" onBackground="neutral-weak">
                  <Icon name="people" size="xs" />
                  <Text textVariant="label-default-s">{impact.wallSubtitle}</Text>
                </Row>
                <Text textVariant="body-default-s" onBackground="neutral-weak" wrap="balance">
                  {impact.wallDescription}
                </Text>
              </Column>
            </Column>

            <Column fillWidth flex={3} borderLeft>
              <Row fillWidth marginTop="48" borderTop>
                <Grid columns="3" m={{ columns: 3 }} s={{ columns: 2 }} fillWidth background="page">
                  {memorialVolunteers.map((volunteer) => (
                    <HoverCard
                      placement="cover"
                      key={volunteer.name}
                      trigger={
                        <Card
                          fillWidth
                          href={volunteer.href}
                          padding="24"
                          background="transparent"
                          gap="16"
                          align="center"
                          direction="column"
                          center
                          border="transparent"
                        >
                          <Avatar
                            src={volunteer.avatar || undefined}
                            value={volunteer.name
                              .split(" ")
                              .map((word) => word[0])
                              .join("")
                              .slice(0, 2)
                              .toUpperCase()}
                            style={{ filter: "grayscale(100%)" }}
                          />
                          <Text textVariant="label-default-s" onBackground="neutral-weak">
                            {volunteer.name}
                          </Text>
                        </Card>
                      }
                    >
                      <Column
                        fill
                        center
                        background="surface"
                        border
                        onBackground="neutral-medium"
                        textVariant="label-default-s"
                        padding="16"
                        gap="4"
                      >
                        <Text textVariant="label-strong-s">{volunteer.name}</Text>
                        {volunteer.years && (
                          <Text textVariant="label-default-xs" onBackground="neutral-weak">
                            {volunteer.years}
                          </Text>
                        )}
                        {volunteer.tribute && (
                          <Text textVariant="label-default-xs" onBackground="neutral-weak" wrap="balance">
                            {volunteer.tribute}
                          </Text>
                        )}
                      </Column>
                    </HoverCard>
                  ))}
                </Grid>
              </Row>
            </Column>
          </Row>
        </Column>
      </Column>
    </Column>
  );
};
