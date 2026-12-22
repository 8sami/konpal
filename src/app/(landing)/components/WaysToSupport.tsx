import { Column, Heading, Row, Text } from "@once-ui-system/core";
import { getLocale } from "@/lib/i18n/server";
import { labelsFor } from "@/lib/i18n";
import { landingLabels } from "@/content/landing/labels";
import { Background1 } from "./blocks/Background1";
import { Faq } from "./blocks/Faq";
import { Plans } from "./blocks/Plans";
import { Testimonial } from "./blocks/Testimonial";

/**
 * "Ways to support" — the Pricing1 block repurposed for a nonprofit:
 * support tiers instead of plans, a partner testimonial, and the FAQ.
 */
export const WaysToSupport = async ({ ...flex }: React.ComponentProps<typeof Column>) => {
  const t = labelsFor(landingLabels, await getLocale());
  const { support } = t;

  return (
    <Column as="section" id="support" fillWidth fitHeight horizontal="center" gap="xl" {...flex}>
      <Column maxWidth="40rem" gap="12" horizontal="center">
        <Heading as="h2" align="center" textVariant="display-strong-m">
          {support.title}
        </Heading>
        <Text align="center" onBackground="neutral-medium" textVariant="body-default-xl" wrap="balance">
          {support.description}
        </Text>
      </Column>
      <Plans
        id="support"
        maxWidth="m"
        plans={support.tiers}
        popularBadge={support.popularBadge}
      />
      <Row maxWidth="m" marginY="l" padding="l" radius="xl" overflow="hidden" horizontal="center">
        <Background1 top="0" left="0" />
        <Testimonial
          maxWidth="s"
          content={support.testimonial.content}
          name={support.testimonial.name}
          company={{ name: support.testimonial.company }}
          role={support.testimonial.role}
        />
      </Row>
      <Faq
        maxWidth="m"
        title={support.faq.title}
        description={support.faq.description}
        categories={support.faq.categories}
        moreQuestions={support.faq.moreQuestions}
        email={support.faq.email}
      />
    </Column>
  );
};
