import { contactEmail } from "@/data/site"

export function participationLink(subject: string) {
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`
}
