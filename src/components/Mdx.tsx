import { BlockQuote, Logo, Row } from "@once-ui-system/core";
import { type MdxComponents, createMdxComponents } from "@once-ui-system/core/mdx";
import { MDXRemote, type MDXRemoteProps } from "next-mdx-remote/rsc";
import type { ReactNode } from "react";

/**
 * MDX content through core's component map (`@once-ui-system/core/mdx`):
 * headings with anchors, paragraphs, links (internal through SmartLink,
 * external in a new tab), images, code blocks with copy, tables and the
 * common components as tags. Only the app's own look is set here: the
 * section break is the logo, and a quote stands apart with no rule.
 */
const components: MdxComponents = createMdxComponents({
  hr: () => (
    <Row fillWidth horizontal="center" paddingY="64">
      <Logo icon={{ light: "/trademarks/icon-light.svg", dark: "/trademarks/icon-dark.svg" }} />
    </Row>
  ),
  blockquote: ({ children }: { children?: ReactNode }) => (
    <BlockQuote separator="none" marginY="64">
      {children}
    </BlockQuote>
  ),
});

type CustomMDXProps = MDXRemoteProps & {
  components?: MdxComponents;
};

export function CustomMDX(props: CustomMDXProps) {
  return (
    <MDXRemote
      {...props}
      options={{ blockJS: false }}
      components={{ ...components, ...(props.components || {}) }}
    />
  );
}
