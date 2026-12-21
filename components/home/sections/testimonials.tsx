import { Reveal } from "@/components/motion/reveals"
import type { HomeDictionary } from "@/i18n/types"

/**
 * Masonry of quote cards. Entries live in `home.testimonials.items`
 * (i18n/dictionaries/en.json); add or remove entries freely.
 */
export function TestimonialsSection({
  copy,
}: {
  copy: HomeDictionary["testimonials"]
}) {
  return (
    <section
      aria-labelledby="testimonials-title"
      className="testimonials-section section-cream"
    >
      <div className="container">
        <Reveal className="testimonials-heading">
          <h2 id="testimonials-title">{copy.title}</h2>
        </Reveal>
        <div className="testimonials-grid">
          {copy.items.map((item, index) => (
            <Reveal
              className="testimonial"
              delay={(index % 3) * 90}
              key={`${item.author}-${index}`}
            >
              <figure>
                <blockquote>{item.quote}</blockquote>
                <figcaption>{item.author}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
