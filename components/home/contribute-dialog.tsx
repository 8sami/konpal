"use client"

import { Dialog } from "@base-ui/react/dialog"
import { ArrowUpRight, X } from "lucide-react"

import type { HomeDictionary } from "@/i18n/types"

type ContributeOption = HomeDictionary["contact"]["options"][number]

/**
 * Full-screen modal listing the ways to contribute. Each option arrives with
 * a resolved `href`, so the dialog stays free of link and contact logic.
 */
export function ContributeDialog({
  copy,
  options,
}: {
  copy: Pick<HomeDictionary["contact"], "cta" | "dialogTitle" | "dialogClose">
  options: (ContributeOption & { href: string })[]
}) {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="button-primary button-cream">
        {copy.cta} <ArrowUpRight aria-hidden="true" size={18} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="contribute-backdrop" />
        <Dialog.Popup className="contribute-popup">
          <Dialog.Close
            aria-label={copy.dialogClose}
            className="contribute-close"
          >
            <X aria-hidden="true" size={22} />
          </Dialog.Close>
          <Dialog.Title className="contribute-title">
            {copy.dialogTitle}
          </Dialog.Title>
          <ul className="contribute-options">
            {options.map((option) => (
              <li
                className={`contribute-card${
                  option.featured ? "contribute-card-featured" : ""
                }`}
                key={option.title}
              >
                <h3>{option.title}</h3>
                <p>{option.description}</p>
                <a
                  className={
                    option.featured
                      ? "button-primary"
                      : "button-primary-outline"
                  }
                  href={option.href}
                >
                  {option.cta} <ArrowUpRight aria-hidden="true" size={18} />
                </a>
              </li>
            ))}
          </ul>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
