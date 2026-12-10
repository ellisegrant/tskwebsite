/**
 * Placeholder photos from Wikimedia Commons, used until TSK supplies
 * its own (or approved partner) photography.
 *
 * Their Creative Commons licences require the credit below to be shown
 * wherever the photo is used. Remove an entry, and its credit, when the
 * photo is replaced.
 */

export type Photo = {
  src: string;
  alt: string;
  credit: {
    author: string;
    license: string;
    licenseUrl: string;
    source: string; // the file's Wikimedia Commons page
  };
};

const CC_BY_SA_2 = "https://creativecommons.org/licenses/by-sa/2.0/";
const CC_BY_SA_3 = "https://creativecommons.org/licenses/by-sa/3.0/";
const CC_BY_SA_4 = "https://creativecommons.org/licenses/by-sa/4.0/";
const CC0 = "https://creativecommons.org/publicdomain/zero/1.0/";

export const PHOTOS = {
  temaContainerTerminal: {
    src: "/images/tema-container-terminal.jpg",
    alt: "Stacked containers under floodlights at the container terminal in Tema, Ghana",
    credit: {
      author: "SteKrueBe",
      license: "CC BY-SA 3.0",
      licenseUrl: CC_BY_SA_3,
      source: "https://commons.wikimedia.org/wiki/File:Containerterminal_in_Tema,_Ghana.jpg",
    },
  },
  takoradiTugCargoShips: {
    src: "/images/takoradi-tug-cargo-ships.jpg",
    alt: "A tug and cargo ships at Takoradi Harbour, Ghana",
    credit: {
      author: "Kees Torn",
      license: "CC BY-SA 2.0",
      licenseUrl: CC_BY_SA_2,
      source:
        "https://commons.wikimedia.org/wiki/File:Cargo_Ships_at_Sekondi-Takoradi_Harbour_(Takoradi_Harbour).jpg",
    },
  },
  takoradiContainerShip: {
    src: "/images/takoradi-container-ship.jpg",
    alt: "A container ship arriving at Takoradi Harbour, Ghana",
    credit: {
      author: "Kees Torn",
      license: "CC BY-SA 2.0",
      licenseUrl: CC_BY_SA_2,
      source:
        "https://commons.wikimedia.org/wiki/File:Cargo_Ships_at_Sekondi-Takoradi_Harbour_(Takoradi_Harbour)_2.jpg",
    },
  },
  takoradiHarbourAerial: {
    src: "/images/takoradi-harbour-aerial.jpg",
    alt: "Aerial view of Takoradi harbour and its oil and gas support base",
    credit: {
      author: "Mac-Jordan Degadjor",
      license: "CC BY-SA 2.0",
      licenseUrl: CC_BY_SA_2,
      source: "https://commons.wikimedia.org/wiki/File:Takoradi_Oilfield_and_Harbour_2.jpg",
    },
  },
  lomePort: {
    src: "/images/lome-port.jpg",
    alt: "Container cranes and stacked containers on the quay at the Port of Lomé, Togo",
    credit: {
      author: "Adoscam",
      license: "CC0",
      licenseUrl: CC0,
      source: "https://commons.wikimedia.org/wiki/File:Port_de_Lom%C3%A9_01.jpg",
    },
  },
  ghanaCargoTruck: {
    src: "/images/ghana-cargo-truck.jpg",
    alt: "A container truck on a highway in Ghana",
    credit: {
      author: "SAgbley",
      license: "CC BY-SA 4.0",
      licenseUrl: CC_BY_SA_4,
      source: "https://commons.wikimedia.org/wiki/File:Cargo_Truck_5.jpg",
    },
  },
  ghanaFuelTanker: {
    src: "/images/ghana-fuel-tanker.jpg",
    alt: "A fuel tanker truck on a road in Ghana",
    credit: {
      author: "JulianGrayscales",
      license: "CC BY-SA 4.0",
      licenseUrl: CC_BY_SA_4,
      source: "https://commons.wikimedia.org/wiki/File:Truck_with_liquid_cargo.jpg",
    },
  },
} satisfies Record<string, Photo>;
