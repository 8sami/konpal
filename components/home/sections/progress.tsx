"use client"

import { useRef, type CSSProperties } from "react"
import Image from "next/image"

import { UnderlineLink } from "@/components/ui/underline-link"
import { goal } from "@/data/site"
import { batches, lastUpdated, ledgerUrl, plantedTrees } from "@/data/progress"
import { gsap, useGSAP } from "@/lib/gsap"

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

function money(value: number | null, currency: string | null) {
  if (value === null) return "—"
  return `${value.toLocaleString("en")}${currency ? ` ${currency}` : ""}`
}

export function Progress() {
  const rootRef = useRef<HTMLElement>(null)
  const planted = plantedTrees
  const hasFigures = planted !== null && batches.length > 0

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root) return

      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".progress-reveal", {
          y: 24,
          autoAlpha: 0,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.1,
          scrollTrigger: { trigger: root, start: "top 80%", once: true },
        })
      })

      return () => mm.revert()
    },
    { scope: rootRef }
  )

  return (
    <section
      ref={rootRef}
      id="progress"
      className="section section-cream !py-24 progress"
      aria-labelledby="progress-title"
    >
      <div className="container">
        <div className="progress-intro progress-reveal">
          <h2 id="progress-title" className="mt-8">
            Progress, in the open.
          </h2>
          <p className="lead mt-4">Verified figures only.</p>
        </div>

        {hasFigures ? (
          <div className="progress-card progress-reveal">
            <div className="progress-meta">
              <h3 className="progress-card-title">
                {planted.toLocaleString("en")} of {goal.toLocaleString("en")}
              </h3>
              {lastUpdated ? (
                <p className="progress-updated">Last updated {lastUpdated}.</p>
              ) : null}
            </div>

            <div
              className="progress-bar mt-4"
              role="progressbar"
              aria-valuenow={planted}
              aria-valuemin={0}
              aria-valuemax={goal}
              aria-label={`${planted} of ${goal} trees planted`}
            >
              <span
                style={
                  {
                    "--progress": `${(planted / goal) * 100}%`,
                  } as CSSProperties
                }
              />
            </div>

            <table className="progress-table mt-6">
              <caption className="sr-only">Planting batches</caption>
              <thead>
                <tr>
                  <th scope="col">Batch</th>
                  <th scope="col">Date</th>
                  <th scope="col" className="num">
                    Trees planted
                  </th>
                  <th scope="col" className="num">
                    Funding received
                  </th>
                  <th scope="col" className="num">
                    Funding spent
                  </th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {batches.map((batch) => (
                  <tr key={batch.name}>
                    <td>{batch.name}</td>
                    <td>{formatDate(batch.date)}</td>
                    <td className="num">
                      {batch.treesPlanted.toLocaleString("en")}
                    </td>
                    <td className="num">
                      {money(batch.fundingReceived, batch.currency)}
                    </td>
                    <td className="num">
                      {money(batch.fundingSpent, batch.currency)}
                    </td>
                    <td>{batch.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {ledgerUrl ? (
              <UnderlineLink
                className="progress-ledger mt-4"
                href={ledgerUrl}
                variant={4}
                prefetch={false}
              >
                Funding ledger
              </UnderlineLink>
            ) : null}
          </div>
        ) : null}

        <figure className="progress-photo-wrap progress-reveal">
          <Image
            className="progress-photo"
            src="/images/goal.webp"
            alt=""
            width={2268}
            height={4032}
            sizes="(min-width: 56rem) 1180px, 100vw"
          />
          {hasFigures ? null : (
            <div className="progress-photo-overlay">
              <h3 className="progress-photo-title">
                Our first batch is on its way.
              </h3>
              <p className="progress-photo-note">Check back soon.</p>
              {lastUpdated ? (
                <p className="progress-updated">Last updated {lastUpdated}.</p>
              ) : null}
            </div>
          )}
        </figure>
      </div>
    </section>
  )
}
