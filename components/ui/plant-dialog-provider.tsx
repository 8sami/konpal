"use client"

import { useEffect, useRef } from "react"

import { PlantForm } from "./plant-form"

export function PlantDialogProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const onOpen = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-plant-trigger]"
      )
      if (!target) return
      event.preventDefault()
      document
        .querySelectorAll<HTMLDialogElement>("dialog[open][data-menu]")
        .forEach((openDialog) => openDialog.close())
      dialog.showModal()
      document.body.style.overflow = "hidden"
    }

    const onClose = () => {
      document.body.style.overflow = ""
    }

    document.addEventListener("click", onOpen)
    dialog.addEventListener("close", onClose)

    return () => {
      document.removeEventListener("click", onOpen)
      dialog.removeEventListener("close", onClose)
      document.body.style.overflow = ""
    }
  }, [])

  return (
    <>
      {children}
      <dialog
        ref={dialogRef}
        id="plant-dialog"
        className="plant-dialog"
        aria-labelledby="plant-dialog-title"
      >
        <div className="plant-dialog-header">
          <h2 id="plant-dialog-title">Plant a tree</h2>
          <button
            type="button"
            className="plant-close"
            onClick={() => dialogRef.current?.close()}
          >
            Close
          </button>
        </div>
        <PlantForm tone="light" />
      </dialog>
    </>
  )
}
