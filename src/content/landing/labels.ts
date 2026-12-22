/**
 * Every user-facing string on the landing surface, per locale. The first
 * entry is the default language (see `i18n.locales` in
 * src/resources/once-ui.config.js); `labelsFor()` falls back to it for any
 * language without its own entry, so `ur` can be added later by copying the
 * `en` shape and translating — nothing else has to change.
 *
 * Data that is not copy (stats, partners, volunteers) lives in
 * ./impact.ts and ./support.ts so it can move to Supabase later.
 */
export interface LandingLabels {
  nav: {
    explore: string;
    organization: string;
    legal: string;
    /** External link shown in the header (the public ledger). */
    hisabKitab: { label: string; href: string };
    links: Record<
      "home" | "impact" | "support" | "blog" | "brand" | "contact" | "terms" | "privacy",
      { label: string; href: string; description: string }
    >;
  };
  hero: {
    badge: string;
    badgeHref: string;
    title: string;
    titleMuted: string;
    description: string;
    primaryCta: string;
    primaryHref: string;
    secondaryCta: string;
    secondaryHref: string;
  };
  impact: {
    label: string;
    title: string;
    statsLabel: string;
    partnersLabel: string;
    wallTitle: string;
    wallSubtitle: string;
    wallDescription: string;
  };
  support: {
    label: string;
    title: string;
    description: string;
    popularBadge: string;
    tiers: {
      name: string;
      price: string;
      priceSuffix?: string;
      href: string;
      cta: string;
      popular?: boolean;
      features: string[];
    }[];
    testimonial: {
      content: string;
      name: string;
      role: string;
      company: string;
    };
    faq: {
      title: string;
      description: string;
      moreQuestions: string;
      email: string;
      categories: { label: string; value: string; content: { title: string; content: string }[] }[];
    };
  };
  cta: {
    title: string;
    description: string;
    primaryCta: string;
    primaryHref: string;
    secondaryCta: string;
    secondaryHref: string;
  };
  newsletter: {
    title: string;
    description: string;
    placeholder: string;
    button: string;
  };
  footer: {
    tagline: string;
    columns: {
      organization: { heading: string; links: { label: string; href: string }[] };
      support: { heading: string; links: { label: string; href: string }[] };
      legal: { heading: string; links: { label: string; href: string }[] };
      connect: { heading: string };
    };
    staffLogin: string;
    rights: string;
  };
}

const landingLabels: Record<string, LandingLabels> = {
  en: {
    nav: {
      explore: "Explore",
      organization: "Organization",
      legal: "Legal",
      // TODO: point at the real public ledger (sheet, page or subdomain).
      hisabKitab: { label: "Hisab Kitab", href: "https://konpal.org/ledger" },
      links: {
        home: { label: "Home", href: "/", description: "Back to the start" },
        impact: { label: "Our impact", href: "/#impact", description: "Trees, volunteers, funds" },
        support: { label: "Ways to support", href: "/#support", description: "Volunteer, donate, partner" },
        blog: { label: "Blog", href: "/blog", description: "News from the field" },
        brand: { label: "Brand", href: "/brand", description: "Logos and assets" },
        contact: { label: "Contact", href: "/contact", description: "Get in touch" },
        terms: { label: "Terms of Use", href: "/terms-of-use", description: "" },
        privacy: { label: "Privacy Policy", href: "/privacy-policy", description: "" },
      },
    },
    hero: {
      badge: "Community planting days, every month",
      badgeHref: "/blog",
      title: "Plant trees for a greener tomorrow",
      titleMuted: "",
      description:
        "A not-for-profit student-led organization planting trees for charity",
      primaryCta: "Sponsor Trees",
      primaryHref: "#support",
      secondaryCta: "Join Us",
      secondaryHref: "/contact",
    },
    impact: {
      label: "Impact",
      title: "Our work, in numbers",
      statsLabel: "And counting",
      partnersLabel: "Organizations we plant with",
      wallTitle: "The graveyard of volunteers",
      wallSubtitle: "In memory of all who gave their time",
      wallDescription:
        "Every person who has ever planted, watered or organized with Konpal leaves a mark here. Thank you for growing the future with us.",
    },
    support: {
      label: "Support",
      title: "Ways to support Konpal",
      description:
        "However you choose to help, every contribution ends up as a tree in the ground — and a record in our open ledger.",
      popularBadge: "Most needed",
      tiers: [
        {
          name: "Volunteer",
          price: "Free",
          href: "mailto:hello@konpal.org?subject=I%20want%20to%20volunteer",
          cta: "Join a planting",
          features: [
            "Planting days every month",
            "Training and tools provided",
            "Certificate of participation",
            "Group and family events",
          ],
        },
        {
          name: "Donate",
          price: "From $5",
          href: "mailto:hello@konpal.org?subject=Donation",
          cta: "Make a donation",
          popular: true,
          features: [
            "Funds saplings and site work",
            "Tax-deductible receipts",
            "Your impact tracked by batch",
            "Public ledger of every tree",
          ],
        },
        {
          name: "Partner",
          price: "Custom",
          href: "mailto:hello@konpal.org?subject=Brand%20partnership",
          cta: "Start a collaboration",
          features: [
            "Brand sponsorships and CSR",
            "Logo on planting sites",
            "Impact reports for your team",
            "Volunteer days for your staff",
          ],
        },
      ],
      testimonial: {
        content:
          "Konpal made it effortless for our team to do good. The impact reports are transparent and every tree we funded is accounted for.",
        name: "Volunteer name",
        role: "Volunteer",
        company: "Community partner",
      },
      faq: {
        title: "Frequently asked questions",
        description: "Everything about supporting Konpal",
        moreQuestions: "Got more questions? Email us at",
        email: "hello@konpal.org",
        categories: [
          {
            label: "General",
            value: "general",
            content: [
              {
                title: "What is Konpal?",
                content:
                  "Konpal is a community-driven tree planting organization. Volunteers and partners plant and track trees together, and every batch is recorded in a single public ledger.",
              },
              {
                title: "How are donations used?",
                content:
                  "Donations fund saplings, tools, site preparation and community events. We publish where every contribution went.",
              },
              {
                title: "Can I volunteer without experience?",
                content:
                  "Yes. Most of our volunteers had never planted a tree before their first planting day. We provide training and tools on site.",
              },
              {
                title: "Do you offer certificates or recognition?",
                content:
                  "Volunteers receive a certificate of participation, and partners receive impact reports for their sponsorships.",
              },
              {
                title: "How do I contact Konpal?",
                content: "Write to us at hello@konpal.org or reach out through the contact page.",
              },
            ],
          },
        ],
      },
    },
    cta: {
      title: "Ready to help us grow?",
      description: "Every tree needs someone to plant it.",
      primaryCta: "Get involved",
      primaryHref: "#support",
      secondaryCta: "Contact us",
      secondaryHref: "/contact",
    },
    newsletter: {
      title: "Get updates from the field",
      description: "Planting days, impact numbers and stories from our sites — a few times a month.",
      placeholder: "you@example.com",
      button: "Subscribe",
    },
    footer: {
      tagline: "Growing forests, together.",
      columns: {
        organization: {
          heading: "Organization",
          links: [
            { label: "Blog", href: "/blog" },
            { label: "Brand", href: "/brand" },
            { label: "Contact", href: "/contact" },
          ],
        },
        support: {
          heading: "Support",
          links: [
            { label: "Ways to support", href: "/#support" },
            { label: "Our impact", href: "/#impact" },
          ],
        },
        legal: {
          heading: "Legal",
          links: [
            { label: "Terms of Use", href: "/terms-of-use" },
            { label: "Privacy Policy", href: "/privacy-policy" },
          ],
        },
        connect: { heading: "Connect" },
      },
      staffLogin: "Staff login",
      rights: "All rights reserved",
    },
  },
};

export { landingLabels };
