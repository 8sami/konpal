import { landingLabels } from "@/content/landing/labels";
import { labelsFor } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";
import { Column, Heading } from "@once-ui-system/core";
import { Ground } from "./Ground";
import { Ribbon } from "./artwork/Ribbon";
import { Ridge } from "./artwork/Ridge";

/** Konpal's tagline on a ribbon, over the promise it makes. */
export async function Statement() {
  const { statement } = labelsFor(landingLabels, await getLocale());

  return (
    <Ground
      artwork={
        <>
          <Ridge shape="rolling" />
          <Ribbon label={statement.tagline} text={`${statement.tagline} ✦ `} />
        </>
      }
      aria-label={statement.tagline}
      ground="sprout"
      paddingBottom="160"
    >
      <Column align="center" horizontal="center">
        <Column maxWidth={1040}>
          <Heading as="p" textVariant="display-strong-l">
            {statement.text}
          </Heading>
        </Column>
      </Column>
    </Ground>
  );
}
