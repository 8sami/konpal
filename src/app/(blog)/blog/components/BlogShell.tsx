import { Column, Logo, Row, SmartLink, Text } from "@once-ui-system/core";
import { schema } from "@/resources";

/*
 * The blog's own header and footer, for a composition without the landing
 * surface: the mark linking to the blog's index and a one-line footer. With
 * landing, the blog layout uses the marketing site's header and footer instead.
 */
export const Banner = (_: React.ComponentProps<typeof Row>) => null;

export const Header = () => (
  <Row as="header" fillWidth horizontal="center" paddingX="l" paddingY="20" s={{ paddingX: "16" }}>
    <Row fillWidth maxWidth="l" vertical="center" horizontal="between">
      <Logo
        icon={{ light: "/trademarks/icon-light.svg", dark: "/trademarks/icon-dark.svg" }}
        wordmark={{
          light: "/trademarks/wordmark-light.svg",
          dark: "/trademarks/wordmark-dark.svg",
        }}
        href="/blog"
      />
      <SmartLink href="/blog">Blog</SmartLink>
    </Row>
  </Row>
);

export const Footer = () => (
  <Row
    as="footer"
    fillWidth
    horizontal="center"
    paddingX="l"
    paddingY="32"
    borderTop
    s={{ paddingX: "16" }}
  >
    <Column fillWidth maxWidth="l">
      <Text textVariant="label-default-s" onBackground="neutral-weak">
        © {new Date().getFullYear()} {schema.name}
      </Text>
    </Column>
  </Row>
);
