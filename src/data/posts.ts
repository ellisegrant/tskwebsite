/**
 * News and Insights articles. Add a post by adding an entry here; the list
 * pages and article pages are built from this file.
 *
 * - `kind`: "news" (company announcements) or "insights" (practical guides).
 * - `date`: YYYY-MM-DD; newest posts are listed first.
 * - `body`: paragraphs; an array inside the body becomes a bullet list.
 * - `draft: true` hides a post on the live site (it still shows when
 *   running the site locally). Remove it once the details are confirmed.
 */
import { PHOTOS, type Photo } from "@/data/photos";

export type PostKind = "news" | "insights";

export type Post = {
  kind: PostKind;
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  image: { src: string; alt: string; credit?: Photo["credit"] };
  body: (string | string[])[];
  draft?: boolean;
};

const ALL_POSTS: Post[] = [
  /* ------------------------------ Insights ------------------------------ */
  {
    kind: "insights",
    slug: "what-a-draft-survey-measures",
    title: "What a draft survey measures",
    date: "2026-11-20",
    excerpt: "How surveyors work out cargo weight from the way a ship sits in the water.",
    image: PHOTOS.takoradiTugCargoShips,
    body: [
      "A draft survey works out how much cargo a vessel has loaded or discharged by measuring how deep she sits in the water.",
      "The surveyor reads the draft marks at the bow, midships and stern on both sides, before and after cargo work. Ballast, fresh water and fuel on board are measured at the same time.",
      "From these readings and the ship's hydrostatic tables, the surveyor calculates the vessel's displacement. The difference between the two surveys, after allowing for changes in ballast, fuel and water, is the weight of cargo.",
      "It is the standard method for bulk cargoes where no shore scale is available. To keep it quick, have these ready:",
      ["The vessel's stability booklet and hydrostatic tables", "Tank sounding records", "The density of the dock water"],
    ],
  },
  {
    kind: "insights",
    slug: "on-hire-and-off-hire-surveys",
    title: "On-hire and off-hire surveys: why both matter",
    date: "2026-10-28",
    excerpt: "An agreed record at delivery and redelivery settles disputes before they start.",
    image: PHOTOS.takoradiContainerShip,
    body: [
      "When a vessel is delivered into or redelivered from a time charter, owners and charterers need an agreed record of her condition and the fuel on board.",
      "An on-hire survey records the condition of holds, hatch covers and decks, and the bunkers remaining on board at delivery. The off-hire survey repeats the same checks at redelivery.",
      "Comparing the two shows who is responsible for any damage and how much fuel is to be paid for.",
      "Where possible, use the same independent surveyor and the same method for both surveys.",
    ],
  },
  {
    kind: "insights",
    slug: "planning-an-urgent-delivery-to-a-vessel",
    title: "Planning an urgent delivery to a vessel",
    date: "2026-09-30",
    excerpt: "The details that save hours when spares or stores are needed at short notice.",
    image: PHOTOS.ghanaCargoTruck,
    body: [
      "When a vessel needs spares or stores at short notice, a few details shared early save hours. Send your supplier:",
      [
        "Vessel name and IMO number",
        "Port, and berth or anchorage",
        "ETA and ETD",
        "Item specifications or part numbers",
        "The agent's contact details",
      ],
      "Share them before the vessel arrives if you can. That leaves time to source the items, clear customs and arrange a truck or launch.",
    ],
  },

  /* -------------------------------- News -------------------------------- */
  // Drafts: confirm the date and details with TSK, then remove `draft`.
  {
    kind: "news",
    slug: "wono-learning-materials-handover",
    title: "Wonɔ initiative hands over learning materials to a coastal school",
    date: "2026-11-01",
    excerpt: "TSK staff delivered exercise books and learning materials through our ocean literacy programme.",
    image: {
      src: "/images/csr-handover.jpg",
      alt: "TSK staff handing over learning materials to a coastal school through the Wonɔ initiative",
    },
    body: [
      "Through the Wonɔ initiative, TSK staff handed over exercise books and learning materials to a school in one of Ghana's coastal communities.",
      "Wonɔ is our ocean literacy programme. It helps young people understand the ocean their communities depend on and shows them the careers it offers.",
    ],
    draft: true,
  },
  {
    kind: "news",
    slug: "ghana-chamber-of-shipping-membership",
    title: "TSK is a registered member of the Ghana Chamber of Shipping",
    date: "2026-10-01",
    excerpt: "Membership connects us with Ghana's shipping community and industry standards.",
    image: PHOTOS.temaContainerTerminal,
    body: [
      "TSK Services Limited is a registered member of the Ghana Chamber of Shipping and the Ghana Ship Suppliers Association.",
      "Membership keeps us connected with Ghana's shipping community and the standards our clients expect.",
    ],
    draft: true,
  },
];

const showDrafts = process.env.NODE_ENV !== "production";

/** Published posts of one kind, newest first. */
export function getPosts(kind: PostKind): Post[] {
  return ALL_POSTS.filter((p) => p.kind === kind && (showDrafts || !p.draft)).sort((a, b) =>
    b.date.localeCompare(a.date),
  );
}

export function getPost(kind: PostKind, slug: string): Post | undefined {
  return getPosts(kind).find((p) => p.slug === slug);
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "2026-11-20" → "20 November 2026" */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
