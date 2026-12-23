import { landingLabels } from "@/content/landing/labels";
import { labelsFor } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";
import { Column, Grid, Heading, Media, Row, Text } from "@once-ui-system/core";
import { Noto_Nastaliq_Urdu } from "next/font/google";
import { Ground } from "./Ground";
import { Ridge } from "./artwork/Ridge";
import { Roots, SoilStones } from "./artwork/Roots";

// Nunito has no Urdu letters. Used only for the word Konpal in its own script.
const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  variable: "--font-nastaliq",
  weight: "700",
  display: "swap",
  preload: false,
});

/** What the name means, and the principles its roots reach. */
export async function Purpose() {
  const { purpose } = labelsFor(landingLabels, await getLocale());

  return (
    <>
      <Ground
        artwork={<Ridge shape="gentle" />}
        aria-labelledby="purpose-title"
        ground="ivory"
        id="purpose"
        paddingBottom="160"
        paddingTop="80"
      >
        <Grid columns="2" fillWidth gap="64" m={{ columns: "1", gap: "32" }}>
          <Row vertical="center" className={nastaliq.variable}>
            <span className="urdu-word" lang="ur">
              {purpose.word}
            </span>
          </Row>
          <Column gap="24" vertical="center">
            <Heading
              as="h2"
              id="purpose-title"
              onBackground="brand-medium"
              textVariant="display-strong-l"
            >
              {purpose.title}
            </Heading>
            <Text onBackground="neutral-medium" textVariant="body-default-xl" wrap="pretty">
              {purpose.definition}
            </Text>
          </Column>
        </Grid>
        <div className="sprout-room" />
      </Ground>
      <Ground
        artwork={
          <>
            <Ridge shape="dip" />
            <SoilStones />
            <div className="sprout">
              <Media
                alt=""
                aspectRatio="1013 / 908"
                sizes="30rem"
                src="/images/landing/sprout.webp"
              />
            </div>
            <Roots />
          </>
        }
        ground="soil"
        paddingBottom="160"
        paddingTop="160"
      >
        <Grid as="ul" className="root-tips" columns="3" fillWidth gap="40" s={{ columns: "1" }}>
          {purpose.principles.map((principle) => (
            <Column align="center" as="li" gap="12" horizontal="center" key={principle.title}>
              <Heading as="h3" textVariant="display-strong-s">
                {principle.title}
              </Heading>
              <Text onBackground="neutral-medium" textVariant="body-default-l">
                {principle.description}
              </Text>
            </Column>
          ))}
        </Grid>
      </Ground>
    </>
  );
}
