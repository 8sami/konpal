"use client"

import { useEffect, useRef, type MouseEvent } from "react"

import { UnderlineLink } from "@/components/ui/underline-link"
import { contactEmail, navLinks, primaryCta } from "@/data/site"

export function MenuOverlay({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
      document.body.style.overflow = "hidden"
    } else if (!open && dialog.open) {
      dialog.close()
    }

    return () => {
      if (dialog.open) {
        dialog.close()
        document.body.style.overflow = ""
      }
    }
  }, [open])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const onClose = () => {
      document.body.style.overflow = ""
      onClose()
    }

    dialog.addEventListener("close", onClose)
    return () => dialog.removeEventListener("close", onClose)
  }, [onClose])

  function handleLink(href: string) {
    dialogRef.current?.close()
    const id = href.slice(1)
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? "auto"
      : "smooth"
    window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior })
    })
  }

  function handleBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === dialogRef.current) dialogRef.current?.close()
  }

  return (
    <dialog
      ref={dialogRef}
      id="menu-dialog"
      className="menu-dialog"
      data-menu
      aria-labelledby="menu-title"
      onClick={handleBackdrop}
    >
      <div className="menu-panel">
        <div className="menu-top">
          <span id="menu-title" className="sr-only">
            Menu
          </span>
          <button
            type="button"
            className="menu-close"
            onClick={() => dialogRef.current?.close()}
          >
            Close
          </button>
        </div>

        <ol className="menu-links">
          {navLinks.map((link, index) => (
            <li key={link.href} style={{ "--i": index } as React.CSSProperties}>
              <UnderlineLink
                className="menu-link"
                href={link.href}
                variant={(index + 2) % 6}
                onClick={() => handleLink(link.href)}
              >
                <span className="menu-numeral">{link.numeral}</span>
                {link.label}
              </UnderlineLink>
            </li>
          ))}
        </ol>

        <div className="menu-bottom">
          <UnderlineLink
            className="menu-email"
            href={`mailto:${contactEmail}`}
            variant={5}
            prefetch={false}
          >
            {contactEmail}
          </UnderlineLink>
          <a
            className="btn btn-primary btn-sm"
            href="#plant"
            data-plant-trigger
          >
            {primaryCta}
          </a>
        </div>
      </div>
    </dialog>
  )
}
