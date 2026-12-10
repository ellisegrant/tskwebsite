/**
 * Leadership team, shared by the Leadership page and the About page.
 *
 * To add a photo: save it in public/images/team/ (portrait, ideally at
 * least 800 × 1000 px) and set `photo` to its path, e.g.
 *   photo: "/images/team/lawrence-dogli.jpg",
 * Until a photo is set, a neutral placeholder is shown.
 */
export type Leader = {
  name: string;
  title: string;
  phone: string;
  email: string;
  photo?: string;
};

export const LEADERSHIP: Leader[] = [
  {
    name: "Lawrence Dogli",
    title: "Managing Director",
    phone: "+233 596 143 779",
    email: "lawrence@tskservices.org.gh",
    photo: undefined, // "/images/team/lawrence-dogli.jpg"
  },
  {
    name: "Enoch Olua Kabutey",
    title: "Chief Executive Officer",
    phone: "+233 247 487 438",
    email: "kabutey@tskservices.org.gh",
    photo: undefined, // "/images/team/enoch-kabutey.jpg"
  },
  {
    name: "Jonas Agyemang Larbi",
    title: "Operations Co-ordinator, Inspections",
    phone: "+233 540 721 283",
    email: "jonas.larbi@tskservices.org.gh",
    photo: undefined, // "/images/team/jonas-larbi.jpg"
  },
];
