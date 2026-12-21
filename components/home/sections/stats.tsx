import {
  FUNDS_RAISED_THOUSANDS,
  PLANTED_TREES,
  VOLUNTEERS_GATHERED,
} from "@/components/home/content"
import { CountUp, Reveal } from "@/components/motion/reveals"
import type { HomeDictionary } from "@/i18n/types"

export function StatsSection({
  copy,
  locale,
}: {
  copy: HomeDictionary["stats"]
  locale: string
}) {
  const stats = [
    { key: "trees", value: PLANTED_TREES, suffix: "", label: copy.trees },
    {
      key: "volunteers",
      value: VOLUNTEERS_GATHERED,
      suffix: "",
      label: copy.volunteers,
    },
    {
      key: "raised",
      value: FUNDS_RAISED_THOUSANDS,
      suffix: "K",
      label: copy.raised,
    },
  ]

  return (
    <section
      aria-labelledby="stats-title"
      className="stats-section section-cream"
    >
      <div className="container">
        <Reveal className="stats-heading">
          <h2 id="stats-title">{copy.title}</h2>
        </Reveal>
        <dl className="stats-grid">
          {stats.map(
            (stat, index) =>
              stat.value !== null && (
                <Reveal className="stat" delay={index * 90} key={stat.key}>
                  <dt className="stat-label">{stat.label}</dt>
                  <dd className="stat-number">
                    <CountUp
                      locale={locale}
                      suffix={stat.suffix}
                      value={stat.value}
                    />
                  </dd>
                </Reveal>
              )
          )}
        </dl>
      </div>
    </section>
  )
}
