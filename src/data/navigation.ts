/**
 * Every link in the header and footer lives here, so menus can be
 * changed without touching the layout components.
 *
 * Links marked `// planned` point to pages that do not exist yet; they
 * will show a "not found" page until each page is built or removed.
 */

export type NavLink = { label: string; href: string; desc?: string };

export type NavItem = {
  label: string;
  href?: string; // plain link when there are no children
  children?: NavLink[];
  viewAll?: NavLink;
};

/* ---------------------------------------------------------------- */
/* Header                                                            */
/* ---------------------------------------------------------------- */

/** Main menu, second row of the header. */
export const MAIN_NAV: NavItem[] = [
  {
    label: "Services",
    children: [
      { label: "Marine & industrial supply", href: "/services/supply", desc: "Fuels, provisions, PPE, tools and spares" },
      { label: "Shipping & logistics", href: "/services/shipping", desc: "Sea, air and land freight with customs support" },
      { label: "Cargo & ship inspection", href: "/services/inspection", desc: "Independent surveys with written reports" },
      { label: "Customs clearance", href: "/services/customs", desc: "Documentation and port coordination" }, // planned
      { label: "Warehousing & storage", href: "/services/warehousing", desc: "Safe handling and storage of cargo" }, // planned
    ],
    viewAll: { label: "All services", href: "/services" },
  },
  {
    label: "Industries",
    children: [
      { label: "Maritime", href: "/industries#maritime" },
      { label: "Oil & gas", href: "/industries#oil-and-gas" },
      { label: "Mining", href: "/industries#mining" },
      { label: "Construction", href: "/industries#construction" },
      { label: "Manufacturing", href: "/industries#manufacturing" },
      { label: "Government & public sector", href: "/industries#government-and-public-sector" },
    ],
    viewAll: { label: "All industries", href: "/industries" },
  },
  { label: "Tracking", href: "/tracking" }, // planned
  {
    label: "Resources",
    children: [
      { label: "News & updates", href: "/news" }, // planned
      { label: "Insights", href: "/insights" }, // planned
      { label: "Company profile", href: "/company-profile" }, // planned
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    label: "Company",
    children: [
      { label: "About us", href: "/about" },
      { label: "Leadership", href: "/team" },
      { label: "Why TSK", href: "/why-tsk" },
      { label: "Sustainability & Wonɔ", href: "/csr" },
      { label: "Careers", href: "/careers" }, // planned
    ],
  },
];

/** Account buttons, right of the main menu. */
export const ACCOUNT_LINKS = {
  register: { label: "Register", href: "/register" }, // planned
  login: { label: "Login", href: "/login" }, // planned
};

/** Small links, top-right row of the header. */
export const UTILITY_NAV = {
  quote: { label: "Request a quote", href: "/contact" },
  support: { label: "Support", href: "/faq" },
  contact: { label: "Contact us", href: "/contact" },
};

/* ---------------------------------------------------------------- */
/* Footer                                                            */
/* ---------------------------------------------------------------- */

export type FooterGroup = { title: string; links: NavLink[]; viewAll?: NavLink };

/** Four columns; each column holds one or more groups. */
export const FOOTER_COLUMNS: FooterGroup[][] = [
  [
    {
      title: "Plan & request",
      links: [
        { label: "Request a quote", href: "/contact" },
        { label: "Vessel supply request", href: "/supply-request" }, // planned
        { label: "Shipment tracking", href: "/tracking" }, // planned
        { label: "Book an inspection", href: "/services/inspection" },
      ],
    },
    {
      title: "Help",
      links: [
        { label: "Office & location", href: "/contact" },
        { label: "Support", href: "/faq" },
        { label: "Contact us", href: "/contact" },
      ],
    },
  ],
  [
    {
      title: "Services",
      links: [
        { label: "Marine & industrial supply", href: "/services/supply" },
        { label: "Marine fuels & lubricants", href: "/services/supply" },
        { label: "Provisions & stores", href: "/services/supply" },
        { label: "PPE & safety equipment", href: "/services/supply" },
        { label: "Sea freight", href: "/services/shipping" },
        { label: "Air freight", href: "/services/shipping" },
        { label: "Land freight", href: "/services/shipping" },
        { label: "Customs clearance", href: "/services/customs" }, // planned
        { label: "Warehousing & storage", href: "/services/warehousing" }, // planned
        { label: "Cargo inspection", href: "/services/inspection" },
        { label: "Ship inspection", href: "/services/inspection" },
        { label: "Draft & bunker surveys", href: "/services/inspection" },
      ],
      viewAll: { label: "View all", href: "/services" },
    },
  ],
  [
    {
      title: "Resources",
      links: [
        { label: "News & updates", href: "/news" }, // planned
        { label: "Industries we serve", href: "/industries" },
        { label: "Insights", href: "/insights" }, // planned
        { label: "FAQ", href: "/faq" },
      ],
    },
    {
      title: "Quick links",
      links: [
        { label: "Client login", href: "/login" }, // planned
        { label: "Company profile", href: "/company-profile" }, // planned
        { label: "Memberships", href: "/why-tsk" },
      ],
    },
  ],
  [
    {
      title: "About",
      links: [
        { label: "About us", href: "/about" },
        { label: "Leadership", href: "/team" },
        { label: "Why TSK", href: "/why-tsk" },
        { label: "Careers", href: "/careers" }, // planned
        { label: "Suppliers & procurement", href: "/procurement" }, // planned
        { label: "Sustainability & Wonɔ", href: "/csr" },
        { label: "Accessibility", href: "/accessibility" }, // planned
      ],
    },
  ],
];

export const LEGAL_LINKS: NavLink[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Cookies", href: "/cookies" },
  { label: "Disclaimer", href: "/disclaimer" },
];
