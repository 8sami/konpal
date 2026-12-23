import { landingLabels } from "@/content/landing/labels";
import { labelsFor } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";
import { Button, Column, Grid, Heading, Text } from "@once-ui-system/core";
import { Ground } from "./Ground";
import { Ridge } from "./artwork/Ridge";
import { TrailMap, TrailPath, TrailPin } from "./artwork/TrailMap";

/** Where planting has happened, and where it goes next. */
export async function Trail() {
  const { trail } = labelsFor(landingLabels, await getLocale());

  return (
    <Ground
      artwork={
        <>
          <Ridge shape="dip" />
          <TrailMap />
        </>
      }
      aria-labelledby="plantations-title"
      ground="cream"
      id="plantations"
      paddingBottom="160"
      paddingTop="80"
    >
      <Grid columns="2" fillWidth gap="80" m={{ columns: "1", gap: "64" }}>
        <TrailPath />
        <Column gap="20" horizontal="start">
          <TrailPin planted />
          <Heading
            as="h2"
            id="plantations-title"
            onBackground="brand-medium"
            textVariant="display-strong-m"
          >
            {trail.planted.title}
          </Heading>
          <Text onBackground="neutral-strong" textVariant="body-default-xl">
            {trail.planted.lead}
          </Text>
          <Text onBackground="neutral-medium" textVariant="body-default-l">
            {trail.planted.body}
          </Text>
        </Column>
        <Column className="trail-next" gap="20" horizontal="start">
          <TrailPin />
          <Heading as="h2" onBackground="brand-medium" textVariant="display-strong-m">
            {trail.next.title}
          </Heading>
          <Text onBackground="neutral-strong" textVariant="body-default-xl">
            {trail.next.lead}
          </Text>
          <Button arrowIcon data-border="rounded" href={trail.next.href} size="l">
            {trail.next.cta}
          </Button>
        </Column>
      </Grid>
    </Ground>
  );
}
