// TODO: replace the canonical domain (konpal.org) with the real one, and
// baseURL in once-ui.config.js to match.
const DOMAIN = "https://konpal.org";

const landing = {
  home: {
    path: "/",
    title: "Konpal — Tree planting, together",
    description:
      "Konpal is a volunteer-powered tree planting organization. Track every sapling, every site and every pair of hands — in the open.",
    image: "/images/og/home.jpg",
    robots: "index,follow",
    canonical: DOMAIN,
  },
  terms: {
    path: "/terms-of-use",
    title: "Terms of Use - Konpal",
    description: "Terms of Use for Konpal.",
    image: "/images/og/home.jpg",
    robots: "index,follow",
    canonical: `${DOMAIN}/terms-of-use`,
  },
  privacy: {
    path: "/privacy-policy",
    title: "Privacy Policy - Konpal",
    description: "Privacy Policy for Konpal.",
    image: "/images/og/home.jpg",
    robots: "index,follow",
    canonical: `${DOMAIN}/privacy-policy`,
  },
  contact: {
    path: "/contact",
    title: "Contact - Konpal",
    description: "Get in touch with the Konpal team.",
    image: "/images/og/home.jpg",
    robots: "index,follow",
    canonical: `${DOMAIN}/contact`,
  },
  brand: {
    path: "/brand",
    title: "Brand - Konpal",
    description: "Konpal's logos and brand assets for partners and press.",
    image: "/images/og/home.jpg",
    robots: "index,follow",
    canonical: `${DOMAIN}/brand`,
  },
}

const product = {
  dashboard: {
    path: "/app",
    title: "Dashboard - Konpal",
    description: "Internal dashboard for Konpal.",
    image: "/images/og/home.jpg",
    robots: "noindex,nofollow",
    canonical: `${DOMAIN}/app`,
  },
  analytics: {
    path: "/app/analytics",
    title: "Analytics - Konpal",
    description: "Analytics for Konpal.",
    image: "/images/og/home.jpg",
    robots: "noindex,nofollow",
    canonical: `${DOMAIN}/app/analytics`,
  },
  users: {
    path: "/app/users",
    title: "Users - Konpal",
    description: "Users for Konpal.",
    image: "/images/og/home.jpg",
    robots: "noindex,nofollow",
    canonical: `${DOMAIN}/app/users`,
  },
  settings: {
    path: "/app/settings",
    title: "Settings - Konpal",
    description: "Settings for Konpal.",
    image: "/images/og/home.jpg",
    robots: "noindex,nofollow",
    canonical: `${DOMAIN}/app/settings`,
  }
}

const blog = {
  home: {
    path: "/blog",
    title: "Blog - Konpal",
    description: "News, planting reports and stories from Konpal.",
    image: "/images/og/home.jpg",
    robots: "index,follow",
    canonical: `${DOMAIN}/blog`,
  },
}

const auth = {
  auth: {
    path: "/auth",
    title: "Staff login - Konpal",
    description: "Sign in to the Konpal dashboard.",
    image: "/images/og/home.jpg",
    robots: "noindex,follow",
    canonical: `${DOMAIN}/auth`,
  },
}

const sameAs = {
  twitter: "",
  linkedin: "",
  discord: "",
};

export { landing, product, auth, blog, sameAs };
