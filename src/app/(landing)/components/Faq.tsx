import { landingLabels } from "@/content/landing/labels";
import { labelsFor } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";
import { AccordionGroup, Column, Grid, Heading, SmartLink, Text } from "@once-ui-system/core";
import { Ground } from "./Ground";
import { LandingNewsletter } from "./LandingNewsletter";
import { Ridge } from "./artwork/Ridge";

export async function Faq() {
  const { faq } = labelsFor(landingLabels, await getLocale()).support;
  const questions = faq.categories.flatMap((category) => category.content);

  return (
    <Ground
      artwork={<Ridge shape="gentle" />}
      aria-labelledby="faq-title"
      ground="ivory"
      id="questions"
      paddingBottom="12rem"
      paddingTop="80"
    >
      <Grid columns="2" fillWidth gap="64" m={{ columns: "1", gap: "40" }}>
        <Column gap="20">
          <Heading
            as="h2"
            id="faq-title"
            onBackground="brand-medium"
            textVariant="display-strong-l"
          >
            {faq.title}
          </Heading>
          <Text onBackground="neutral-medium" textVariant="body-default-l">
            {faq.moreQuestions} <SmartLink href={`mailto:${faq.email}`}>{faq.email}</SmartLink>
          </Text>
        </Column>
        <AccordionGroup
          background="surface"
          items={questions.map((question, index) => ({
            title: question.title,
            content: (
              <Text onBackground="neutral-medium" textVariant="body-default-m">
                {question.content}
              </Text>
            ),
            defaultOpen: index === 0,
          }))}
          radius="xl"
          size="l"
        />
      </Grid>
      <LandingNewsletter />
    </Ground>
  );
}
