import "server-only"

import type { Locale } from "./config"
import type { Dictionary } from "./types"

const dictionaries = {
  en: () => import("./dictionaries/en.json").then((module) => module.default),
} satisfies Record<Locale, () => Promise<Dictionary>>

export function getDictionary(locale: Locale) {
  return dictionaries[locale]()
}
