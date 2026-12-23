"use client";

import { useEffect, useState } from "react";
import { Button, Fade, Logo, Row, SmartLink } from "@once-ui-system/core";
import { useLocale } from "@/components/LocaleProvider";
import { labelsFor } from "@/lib/i18n";
import { landingLabels } from "@/content/landing/labels";
import { schema } from "@/resources";

/** Scroll distance before the header slides in. */
const SHOW_AFTER = 80;

export const Header = () => {
  // Hidden at the top of the page; slides in once the visitor scrolls down
  // and slides back out near the top.
  const [visible, setVisible] = useState(false);
  const t = labelsFor(landingLabels, useLocale());

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {visible && (
        <Fade
          height="4rem"
          fillWidth
          to="bottom"
          position="fixed"
          top="0"
          base="transparent"
          zIndex={2}
          pointerEvents="none"
        />
      )}
      <Row
        fillWidth
        horizontal="center"
        paddingTop="8"
        paddingX="m"
        position="fixed"
        top="0"
        zIndex={2}
        inert={!visible}
        style={{
          transform: visible ? "translateY(0)" : "translateY(-120%)",
          transition: "transform 300ms ease",
          pointerEvents: visible ? "auto" : "none",
        }}
      >
        <Row
          as="header"
          border
          maxWidth="xs"
          radius="xl"
          paddingLeft="16"
          paddingRight="8"
          paddingY="8"
          gap="8"
          vertical="center"
          background="page"
        >
          <Logo
            wordmark={{
              light: "/trademarks/konpal-logo.png",
              dark: "/trademarks/konpal-logo-white.png",
            }}
            href="/"
            alt={schema.name}
            brand={{ copy: true, url: "/brand" }}
          />
          <Row fillWidth vertical="center" horizontal="end" gap="16">
            <Row gap="16" vertical="center" m={{ hide: true }}>
              <SmartLink href={t.nav.hisabKitab.href} target="_blank">
                {t.nav.hisabKitab.label}
              </SmartLink>
              <SmartLink href={t.nav.links.blog.href}>{t.nav.links.blog.label}</SmartLink>
            </Row>
            <Button size="s" href={t.hero.primaryHref}>
              {t.hero.primaryCta}
            </Button>
          </Row>
        </Row>
      </Row>
    </>
  );
};
