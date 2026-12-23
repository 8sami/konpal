import { memorialVolunteers } from "@/content/landing/impact";
import { landingLabels } from "@/content/landing/labels";
import { labelsFor } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";
import { Column, Grid, Heading, SmartLink, Text } from "@once-ui-system/core";
import { Ground } from "./Ground";
import { Ridge } from "./artwork/Ridge";

/** The volunteer memorial wall: a plant label in the ground for each person. */
export async function VolunteerWall() {
  const { impact } = labelsFor(landingLabels, await getLocale());

  return (
    <Ground
      artwork={<Ridge shape="gentle" />}
      aria-labelledby="wall-title"
      ground="ivory"
      paddingBottom="160"
      paddingTop="80"
    >
      <Grid columns="2" fillWidth gap="40" m={{ columns: "1", gap: "24" }}>
        <Heading as="h2" id="wall-title" onBackground="brand-medium" textVariant="display-strong-l">
          {impact.wallTitle}
        </Heading>
        <Column gap="12" vertical="end">
          <Text onBackground="neutral-strong" textVariant="heading-strong-l">
            {impact.wallSubtitle}
          </Text>
          <Text onBackground="neutral-medium" textVariant="body-default-l">
            {impact.wallDescription}
          </Text>
        </Column>
      </Grid>
      <Grid as="ul" columns="3" fillWidth gap="32" s={{ columns: "1" }}>
        {memorialVolunteers.map((volunteer) => (
          <Column as="li" className="plant-label" key={volunteer.name}>
            <Column className="plant-label-face" fill gap="8" padding="24" zIndex={1}>
              <Text as="h3" textVariant="heading-strong-l">
                {volunteer.href ? (
                  <SmartLink href={volunteer.href} unstyled>
                    {volunteer.name}
                  </SmartLink>
                ) : (
                  volunteer.name
                )}
              </Text>
              {volunteer.tribute && <Text textVariant="body-default-m">{volunteer.tribute}</Text>}
              {volunteer.years && <Text textVariant="label-strong-s">{volunteer.years}</Text>}
            </Column>
          </Column>
        ))}
      </Grid>
    </Ground>
  );
}
