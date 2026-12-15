"use client"

import { useId, useState, type FormEvent } from "react"
import { ChevronDown } from "lucide-react"

import { contactEmail } from "@/data/site"

const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT

export function PlantForm({
  tone,
  id,
  selectIcon = false,
}: {
  tone: "dark" | "light"
  id?: string
  selectIcon?: boolean
}) {
  const [state, setState] = useState<"idle" | "success" | "error">("idle")
  const [message, setMessage] = useState("")
  const uid = useId().replace(/:/g, "")
  const formId = id ?? `plant-form-${uid}`
  const nameId = `${formId}-name`
  const emailId = `${formId}-email`
  const helpId = `${formId}-help`
  const companyId = `${formId}-company`

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget

    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }

    const data = new FormData(form)
    const name = String(data.get("name") ?? "")
    const email = String(data.get("email") ?? "")
    const help = String(data.get("help") ?? "")

    if (String(data.get("company") ?? "") !== "") {
      setState("success")
      setMessage("Thank you. Your request is with Konpal.")
      form.reset()
      return
    }

    if (endpoint) {
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, help }),
        })
        if (!response.ok) throw new Error("Request failed")
        setState("success")
        setMessage("Thank you. Your request is with Konpal.")
        form.reset()
      } catch {
        setState("error")
        setMessage(`Something went wrong. Email ${contactEmail} instead.`)
      }
      return
    }

    const subject = encodeURIComponent("Plant a tree")
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nHow would you like to help?: ${help}`
    )
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`
    setState("success")
    setMessage("Opening your email app to send your message.")
  }

  const selectField = (
    <select id={helpId} name="help" required defaultValue="">
      <option value="">Select one</option>
      <option>Plant a tree</option>
      <option>Sponsor a tree</option>
      <option>Partner with us</option>
      <option>Not sure yet</option>
    </select>
  )

  return (
    <form
      id={formId}
      className="plant-form"
      data-tone={tone}
      onSubmit={submit}
      action={`mailto:${contactEmail}`}
      method="post"
      encType="text/plain"
    >
      <div className="field">
        <label htmlFor={nameId}>Name</label>
        <input
          id={nameId}
          name="name"
          autoComplete="name"
          required
          placeholder="Your name"
        />
      </div>
      <div className="field">
        <label htmlFor={emailId}>Email</label>
        <input
          id={emailId}
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
        />
      </div>
      <div className="field">
        <label htmlFor={helpId}>How would you like to help?</label>
        {selectIcon ? (
          <div className="field-select">
            {selectField}
            <ChevronDown
              className="field-select-icon"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>
        ) : (
          selectField
        )}
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor={companyId}>Company</label>
        <input id={companyId} name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" className="btn btn-form">
        Send
      </button>
      <p
        className="form-status"
        role="status"
        aria-live="polite"
        data-state={state}
      >
        {message}
      </p>
    </form>
  )
}
