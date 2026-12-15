type FaqItem = {
  question: string
  answer: string
}

// The visible answers and the FAQPage JSON-LD both read this array, so the
// markup and the structured data cannot drift.
export const faqItems: FaqItem[] = [
  {
    question: "What is Sadaqah Jariyah?",
    answer:
      "Continuous charity that keeps giving long after the planting ends.",
  },
  {
    question: "Where are the trees planted?",
    // TODO(confirm): country and site specifics are still with the team.
    answer:
      "Konpal is not tied to any country. Sites are chosen so the tree will be cared for and safe from harm.",
  },
  {
    question: "How do I plant or sponsor a tree?",
    // TODO(confirm): exact process, fees and next steps.
    answer:
      "Use the plant form in the final section, or email konpal.earth@gmail.com. The team will confirm the next step.",
  },
  {
    question: "Can I see where funding goes?",
    answer:
      "Progress and funding are public. See the Progress section for the latest verified information.",
  },
  {
    question: "Who is behind Konpal?",
    // TODO(confirm): team and leadership details.
    answer: "Konpal is a youth-led organization.",
  },
]
