"use client";

import { Button, Column, Dropdown, Option } from "@once-ui-system/core";
import { usePathname } from "next/navigation";
import { locales, stripLocale } from "@/lib/i18n";
import { useLocale } from "./LocaleProvider";

/** A language's own name for itself: "Magyar", "Deutsch". */
const nameOf = (locale: string) => {
  try {
    const name = new Intl.DisplayNames([locale], { type: "language" }).of(locale) ?? locale;
    return name.charAt(0).toLocaleUpperCase(locale) + name.slice(1);
  } catch {
    return locale;
  }
};

/**
 * Switches the page to another of the app's languages (`i18n.locales`). A full
 * load rather than a client navigation: the proxy remembers the choice in a
 * cookie on the way, and every server-rendered string has to change. Renders
 * nothing for a one-language app.
 */
export const LocaleSwitcher: React.FC = () => {
  const locale = useLocale();
  const pathname = stripLocale(usePathname());
  if (locales.length < 2) return null;

  // Always the prefixed URL, the default language's too: `/en/store` is what
  // tells the proxy to switch back, and it redirects to `/store`.
  const hrefFor = (target: string) => `/${target.toLowerCase()}${pathname === "/" ? "" : pathname}`;

  return (
    <Dropdown
      minWidth="8rem"
      trigger={
        <Button
          variant="secondary"
          weight="default"
          size="s"
          label={locale.split("-")[0]?.toUpperCase()}
          aria-label={nameOf(locale)}
        />
      }
    >
      <Column padding="4" gap="2">
        {locales.map((code) => (
          <Option
            key={code}
            value={code}
            label={nameOf(code)}
            selected={code === locale}
            onClick={() => window.location.assign(hrefFor(code))}
          />
        ))}
      </Column>
    </Dropdown>
  );
};
