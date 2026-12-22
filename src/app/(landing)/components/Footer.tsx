import {
  Button,
  Column,
  Grid,
  Logo,
  Row,
  SmartLink,
  Text,
} from "@once-ui-system/core";
import { Cta } from "./Cta";
import { schema, social } from "@/resources";
import { getLocale } from "@/lib/i18n/server";
import { labelsFor } from "@/lib/i18n";
import { landingLabels } from "@/content/landing/labels";

export const Footer = async () => {
  const t = labelsFor(landingLabels, await getLocale());
  const { columns, staffLogin, rights, tagline } = t.footer;

  const linkColumns = [columns.organization, columns.support, columns.legal];

  return (
    <Column as="footer" fillWidth horizontal="center" paddingTop="xl" gap="xl">
      <Cta />
      <Row fillWidth paddingX="l" maxWidth="l" paddingY="xl" gap="xl" m={{direction: "column"}}>
        <Column fillWidth vertical="center" gap="40" paddingX="20">
          <Row gap="12" textVariant="label-default-m" maxWidth="l" vertical="center">
            <Logo style={{marginLeft: "-0.125rem"}} showIn="dark" href="/" icon="/trademarks/icon-dark.svg" size="m" />
            <Logo style={{marginLeft: "-0.125rem"}} showIn="light" href="/" icon="/trademarks/icon-light.svg" size="m" />
            <Text onBackground="neutral-weak">{tagline}</Text>
          </Row>
          <Row horizontal="between" gap="xl" paddingX="2" m={{direction: "column"}} vertical="center">
            <Grid columns={4} m={{columns: 2}} s={{columns: 1}} fillWidth gap="32">
              {linkColumns.map((column) => (
                <Column key={column.heading} fillWidth gap="12" textVariant="label-default-m">
                  <Row paddingX="2" marginBottom="8">
                    {column.heading}
                  </Row>
                  {column.links.map((link) => (
                    <Row key={link.href}>
                      <SmartLink href={link.href}>{link.label}</SmartLink>
                    </Row>
                  ))}
                </Column>
              ))}
              <Column fillWidth data-border="rounded" gap="8">
                <Row paddingX="2" marginBottom="12" textVariant="label-default-m">
                  {columns.connect.heading}
                </Row>
                {social.map((item) => (
                  <Button
                    key={item.name}
                    href={item.link}
                    weight="default"
                    prefixIcon={item.icon}
                    label={item.name}
                    size="s"
                    variant="secondary"
                  />
                ))}
              </Column>
            </Grid>
          </Row>
        </Column>
      </Row>
      <Row fillWidth horizontal="center" borderTop="neutral-alpha-medium">
        <Row
          fillWidth
          paddingX="l"
          maxWidth="l"
          paddingY="24"
          textVariant="label-default-s"
          onBackground="neutral-medium"
          horizontal="between"
          vertical="center"
        >
          <Text>
            © {new Date().getFullYear()} {schema.name}{" "}
            <Text onBackground="neutral-weak">{"// "}{rights}</Text>
          </Text>
          <SmartLink href="/auth">{staffLogin}</SmartLink>
        </Row>
      </Row>
    </Column>
  );
};
