import { landingLabels } from "@/content/landing/labels";
import { labelsFor } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";
import { schema, social } from "@/resources";
import {
  Button,
  Column,
  Grid,
  Heading,
  Logo,
  Media,
  Row,
  SmartLink,
  Text,
} from "@once-ui-system/core";
import { Ground } from "./Ground";
import { Ridge } from "./artwork/Ridge";

/** The closing call and the site's links, on the forest floor under a neem tree. */
export const Footer = async () => {
  const { cta, footer } = labelsFor(landingLabels, await getLocale());
  const { columns } = footer;

  return (
    <Ground
      as="footer"
      artwork={
        <>
          <Ridge shape="dip" trees="left" />
          <div className="neem">
            <Media
              alt=""
              aspectRatio="1400 / 1735"
              sizes="(max-width: 768px) 80vw, 45vw"
              src="/images/landing/neemtree.webp"
            />
          </div>
        </>
      }
      ground="forest"
      overflowX="clip"
      paddingBottom="32"
      paddingTop="104"
    >
      <Column gap="32" horizontal="start" maxWidth={680}>
        <Heading as="h2" textVariant="display-strong-xl" data-exclude-nav>
          {cta.title}
        </Heading>
        <Text textVariant="body-default-xl">{cta.description}</Text>
        <Row gap="12" wrap>
          <Button
            id="cta-button"
            data-border="rounded"
            hover="rise"
            href={cta.primaryHref}
            size="l"
            tone="accent"
          >
            {cta.primaryCta}
          </Button>
          <Button data-border="rounded" href={cta.secondaryHref} size="l" variant="glass">
            {cta.secondaryCta}
          </Button>
        </Row>
      </Column>
      <div className="neem-room" />
      <Grid columns="4" fillWidth gap="32" s={{ columns: "2" }}>
        {[columns.organization, columns.support, columns.legal].map((column) => (
          <Column gap="12" key={column.heading} textVariant="body-default-m">
            <Text textVariant="label-strong-m">{column.heading}</Text>
            {column.links.map((link) => (
              <Row key={link.href}>
                <SmartLink href={link.href}>{link.label}</SmartLink>
              </Row>
            ))}
          </Column>
        ))}
        <Column gap="12" textVariant="body-default-m">
          <Text textVariant="label-strong-m">{columns.connect.heading}</Text>
          {social.map((item) => (
            <Row key={item.name}>
              <SmartLink href={item.link}>{item.name}</SmartLink>
            </Row>
          ))}
        </Column>
      </Grid>
      <Row
        borderTop
        fillWidth
        gap="20"
        horizontal="between"
        paddingTop="24"
        textVariant="body-default-s"
        vertical="center"
        wrap
      >
        <Row gap="20" vertical="center" wrap>
          <Logo alt={schema.name} href="/" size="m" wordmark="/trademarks/konpal-logo-white.png" />
          <Text onBackground="neutral-medium">{footer.tagline}</Text>
        </Row>
        <Row gap="20" vertical="center" wrap>
          <Text onBackground="neutral-medium">
            © {new Date().getFullYear()} {schema.name}. {footer.rights}
          </Text>
          <SmartLink href="/auth">{footer.staffLogin}</SmartLink>
        </Row>
      </Row>
    </Ground>
  );
};
