import {
  Background,
  Button,
  Column,
  Heading,
  Icon,
  Row,
  Scroller,
  Text,
} from "@once-ui-system/core";

export interface SupportTier {
  name: string;
  price: string;
  priceSuffix?: string;
  href: string;
  cta: string;
  popular?: boolean;
  features: string[];
}

interface PlanCardProps extends React.ComponentProps<typeof Row> {
  id: string;
  plan: SupportTier;
  color: "neutral" | "brand" | "accent";
}

const PlanCard: React.FC<PlanCardProps> = ({ id, plan, color, ...flex }) => {
  const borderColor = `${color}-alpha-medium` as const;
  const textColor = `${color}-medium` as const;
  const gradientColor = `${color}-background-strong` as const;

  return (
    <Column id={plan.name} border={borderColor} fill overflow="hidden" {...flex}>
      <Column fill padding="12" gap="8">
        {color === "brand" && (
          <Background
            top="0"
            left="0"
            position="absolute"
            gradient={{
              x: "50%",
              y: "30%",
              width: "60%",
              height: "100%",
              tilt: 45,
              opacity: 100,
              display: true,
              colorStart: gradientColor,
              colorEnd: "static-transparent",
            }}
          />
        )}
        <Column fill gap="4" padding="24">
          <Column fillWidth gap="8" marginBottom="12">
            <Heading as="h3" align="left" onBackground={textColor} textVariant="heading-strong-xs">
              {plan.name}
            </Heading>
            <Text align="left" textVariant="heading-default-xl">
              {plan.price}{" "}
              {plan.priceSuffix && (
                <Text onBackground="neutral-strong" textVariant="body-default-s">
                  {plan.priceSuffix}
                </Text>
              )}
            </Text>
          </Column>
          <Column fillWidth gap="16" paddingTop="20" paddingBottom="12">
            {plan.features.map((feature, index) => (
              <Row key={index} vertical="center" gap="12">
                <Icon name="check" size="xs" onBackground={textColor} />
                <Text align="left" onBackground="neutral-medium" textVariant="label-default-m">
                  {feature}
                </Text>
              </Row>
            ))}
          </Column>
        </Column>
        <Button
          id={`${id}-button`}
          href={plan.href}
          variant={color === "neutral" ? "secondary" : "primary"}
          fillWidth
          arrowIcon
        >
          {plan.cta}
        </Button>
      </Column>
    </Column>
  );
};

interface PlansProps extends React.ComponentProps<typeof Row> {
  id: string;
  plans: SupportTier[];
  popularBadge: string;
}

export const Plans: React.FC<PlansProps> = ({ id, plans, popularBadge, ...flex }) => {
  const colors: ("neutral" | "brand" | "accent")[] = plans.map((plan) =>
    plan.popular ? "brand" : "neutral",
  );
  // Give the last non-popular tier the accent colour so three tiers don't
  // read as two identical cards.
  const lastPlain = colors.map((c, i) => (c === "neutral" ? i : -1)).filter((i) => i >= 0).pop();
  if (lastPlain !== undefined && colors.filter((c) => c === "neutral").length > 1) {
    colors[lastPlain] = "accent";
  }

  return (
    <Scroller maxWidth="m">
      <Row gap="-1" {...flex}>
        {plans.map((plan, index) => (
          <Row
            key={plan.name}
            fillWidth
            paddingTop={index === 0 || index === plans.length - 1 ? "40" : undefined}
            minWidth="18rem"
          >
            {plan.popular ? (
              <Column fillWidth minWidth="18rem">
                <Row
                  paddingX="16"
                  minHeight="40"
                  gap="8"
                  center
                  topRadius="m"
                  onBackground="brand-strong"
                  borderTop="brand-alpha-medium"
                  borderLeft="brand-alpha-medium"
                  borderRight="brand-alpha-medium"
                  textVariant="label-default-m"
                >
                  {popularBadge}
                </Row>
                <PlanCard id={`${id}-${index}`} plan={plan} color={colors[index]} zIndex={1} />
              </Column>
            ) : (
              <PlanCard
                id={`${id}-${index}`}
                plan={plan}
                color={colors[index]}
                leftRadius={index === 0 ? "l" : undefined}
                rightRadius={index === plans.length - 1 ? "l" : undefined}
              />
            )}
          </Row>
        ))}
      </Row>
    </Scroller>
  );
};
