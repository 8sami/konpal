import { Column, StyleScope } from "@once-ui-system/core";
import type { ComponentProps, ReactNode } from "react";

/** Konpal's colours. The two seeds give every button, link and focus ring in a section its tone. */
const palette = {
  forest: "#1b3b1c",
  sprout: "#3b703e",
  cream: "#f5e9db",
  ivory: "#f9f7f4",
  marigold: "#f3c04b",
  /** Sampled from the soil in sprout.webp, so the photo sits in it. */
  soil: "#21140e",
} as const;

const brand = {
  brand: "custom",
  brandSeed: palette.sprout,
  accent: "custom",
  accentSeed: palette.marigold,
  neutral: "sand",
  border: "playful",
  solid: "color",
  solidStyle: "flat",
} as const;

const grounds = {
  ivory: { ...brand, theme: "light", pageBackground: palette.ivory },
  cream: { ...brand, theme: "light", pageBackground: palette.cream },
  sprout: { ...brand, theme: "dark", pageBackground: palette.sprout },
  forest: { ...brand, theme: "dark", pageBackground: palette.forest },
  soil: { ...brand, theme: "dark", pageBackground: palette.soil },
} as const;

type GroundProps = Omit<ComponentProps<typeof Column>, "as" | "background"> & {
  as?: "section" | "footer";
  ground: keyof typeof grounds;
  /** Artwork behind the content, such as a Ridge. */
  artwork?: ReactNode;
};

/** A full-width section standing on one of Konpal's colours. */
export function Ground({ ground, artwork, as = "section", children, ...rest }: GroundProps) {
  return (
    <StyleScope config={grounds[ground]} fillWidth>
      <Column
        as={as}
        className="drawn"
        background="page"
        fillWidth
        horizontal="center"
        paddingX="l"
        s={{ paddingX: "16" }}
        {...rest}
      >
        {artwork}
        <Column gap="64" maxWidth={1280} zIndex={1}>
          {children}
        </Column>
      </Column>
    </StyleScope>
  );
}
