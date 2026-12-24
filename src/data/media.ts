export interface MediaVariant {
  src: string;
  width: number;
  height: number;
}

export interface EditorialAsset {
  id: string;
  title: string;
  alt: string;
  disclosure: string;
  aspectDesktop: string;
  aspectMobile: string;
  desktop: {
    src: string;
    srcSet: string;
    width: number;
    height: number;
  };
  mobile: {
    src: string;
    srcSet: string;
    width: number;
    height: number;
  };
}

export type EditorialAssetId =
  | "GH-01"
  | "GH-02"
  | "GH-03"
  | "GH-04"
  | "GH-05"
  | "GH-06"
  | "GH-07";

export const EDITORIAL_ASSETS: Record<EditorialAssetId, EditorialAsset> = {
  "GH-01": {
    id: "GH-01",
    title: "Hero editorial portrait",
    alt: "Illustrative portrait of a woman with dark wavy hair against a warm sand backdrop.",
    disclosure: "Illustrative image — created for this demo, not GlamHub client work.",
    aspectDesktop: "3 / 2",
    aspectMobile: "4 / 5",
    desktop: {
      src: "/images/editorial/gh-01-hero-illustrative-desktop-1536.webp",
      srcSet:
        "/images/editorial/gh-01-hero-illustrative-desktop-768.webp 768w, /images/editorial/gh-01-hero-illustrative-desktop-1152.webp 1152w, /images/editorial/gh-01-hero-illustrative-desktop-1536.webp 1536w",
      width: 1536,
      height: 1024,
    },
    mobile: {
      src: "/images/editorial/gh-01-hero-illustrative-mobile-780.webp",
      srcSet:
        "/images/editorial/gh-01-hero-illustrative-mobile-390.webp 390w, /images/editorial/gh-01-hero-illustrative-mobile-585.webp 585w, /images/editorial/gh-01-hero-illustrative-mobile-780.webp 780w",
      width: 780,
      height: 975,
    },
  },
  "GH-02": {
    id: "GH-02",
    title: "Haircut & styling detail",
    alt: "Illustrative close-up of a comb shaping dark wavy hair beside a man's temple.",
    disclosure: "Illustrative image — created for this demo.",
    aspectDesktop: "3 / 2",
    aspectMobile: "4 / 5",
    desktop: {
      src: "/images/editorial/gh-02-haircut-illustrative-desktop-1200.webp",
      srcSet:
        "/images/editorial/gh-02-haircut-illustrative-desktop-480.webp 480w, /images/editorial/gh-02-haircut-illustrative-desktop-800.webp 800w, /images/editorial/gh-02-haircut-illustrative-desktop-1200.webp 1200w",
      width: 1200,
      height: 800,
    },
    mobile: {
      src: "/images/editorial/gh-02-haircut-illustrative-mobile-780.webp",
      srcSet:
        "/images/editorial/gh-02-haircut-illustrative-mobile-390.webp 390w, /images/editorial/gh-02-haircut-illustrative-mobile-585.webp 585w, /images/editorial/gh-02-haircut-illustrative-mobile-780.webp 780w",
      width: 780,
      height: 975,
    },
  },
  "GH-03": {
    id: "GH-03",
    title: "Colour & balayage inspiration",
    alt: "Illustrative rear three-quarter view of dark waves with caramel colour accents.",
    disclosure: "Illustrative colour inspiration — not a salon client result.",
    aspectDesktop: "4 / 5",
    aspectMobile: "4 / 5",
    desktop: {
      src: "/images/editorial/gh-03-colour-illustrative-desktop-1122.webp",
      srcSet:
        "/images/editorial/gh-03-colour-illustrative-desktop-480.webp 480w, /images/editorial/gh-03-colour-illustrative-desktop-800.webp 800w, /images/editorial/gh-03-colour-illustrative-desktop-1122.webp 1122w",
      width: 1122,
      height: 1402,
    },
    mobile: {
      src: "/images/editorial/gh-03-colour-illustrative-mobile-780.webp",
      srcSet:
        "/images/editorial/gh-03-colour-illustrative-mobile-390.webp 390w, /images/editorial/gh-03-colour-illustrative-mobile-585.webp 585w, /images/editorial/gh-03-colour-illustrative-mobile-780.webp 780w",
      width: 780,
      height: 976,
    },
  },
  "GH-04": {
    id: "GH-04",
    title: "Hair treatment material study",
    alt: "Illustrative detail of damp hair and conditioning cream on a textured towel.",
    disclosure: "Illustrative material study — created for this demo.",
    aspectDesktop: "3 / 2",
    aspectMobile: "4 / 5",
    desktop: {
      src: "/images/editorial/gh-04-treatment-illustrative-desktop-1200.webp",
      srcSet:
        "/images/editorial/gh-04-treatment-illustrative-desktop-480.webp 480w, /images/editorial/gh-04-treatment-illustrative-desktop-800.webp 800w, /images/editorial/gh-04-treatment-illustrative-desktop-1200.webp 1200w",
      width: 1200,
      height: 800,
    },
    mobile: {
      src: "/images/editorial/gh-04-treatment-illustrative-mobile-780.webp",
      srcSet:
        "/images/editorial/gh-04-treatment-illustrative-mobile-390.webp 390w, /images/editorial/gh-04-treatment-illustrative-mobile-585.webp 585w, /images/editorial/gh-04-treatment-illustrative-mobile-780.webp 780w",
      width: 780,
      height: 975,
    },
  },
  "GH-05": {
    id: "GH-05",
    title: "Nail care inspiration",
    alt: "Illustrative close-up of terracotta and ivory nail art on a relaxed hand.",
    disclosure: "Illustrative nail inspiration — not a salon client result.",
    aspectDesktop: "4 / 5",
    aspectMobile: "4 / 5",
    desktop: {
      src: "/images/editorial/gh-05-nails-illustrative-desktop-1122.webp",
      srcSet:
        "/images/editorial/gh-05-nails-illustrative-desktop-480.webp 480w, /images/editorial/gh-05-nails-illustrative-desktop-800.webp 800w, /images/editorial/gh-05-nails-illustrative-desktop-1122.webp 1122w",
      width: 1122,
      height: 1402,
    },
    mobile: {
      src: "/images/editorial/gh-05-nails-illustrative-mobile-780.webp",
      srcSet:
        "/images/editorial/gh-05-nails-illustrative-mobile-390.webp 390w, /images/editorial/gh-05-nails-illustrative-mobile-585.webp 585w, /images/editorial/gh-05-nails-illustrative-mobile-780.webp 780w",
      width: 780,
      height: 976,
    },
  },
  "GH-06": {
    id: "GH-06",
    title: "Editorial makeup concept",
    alt: "Illustrative bridal portrait with softly defined eye makeup, red fabric and a gold earring.",
    disclosure: "Editorial concept only — bridal packages require salon confirmation.",
    aspectDesktop: "4 / 5",
    aspectMobile: "4 / 5",
    desktop: {
      src: "/images/editorial/gh-06-bridal-illustrative-desktop-1122.webp",
      srcSet:
        "/images/editorial/gh-06-bridal-illustrative-desktop-480.webp 480w, /images/editorial/gh-06-bridal-illustrative-desktop-800.webp 800w, /images/editorial/gh-06-bridal-illustrative-desktop-1122.webp 1122w",
      width: 1122,
      height: 1402,
    },
    mobile: {
      src: "/images/editorial/gh-06-bridal-illustrative-mobile-780.webp",
      srcSet:
        "/images/editorial/gh-06-bridal-illustrative-mobile-390.webp 390w, /images/editorial/gh-06-bridal-illustrative-mobile-585.webp 585w, /images/editorial/gh-06-bridal-illustrative-mobile-780.webp 780w",
      width: 780,
      height: 976,
    },
  },
  "GH-07": {
    id: "GH-07",
    title: "Facial & skin care detail",
    alt: "Illustrative close-up of a cosmetic brush applying cream to a woman's cheek.",
    disclosure: "Illustrative image — created for this demo.",
    aspectDesktop: "3 / 2",
    aspectMobile: "4 / 5",
    desktop: {
      src: "/images/editorial/gh-07-skincare-illustrative-desktop-1200.webp",
      srcSet:
        "/images/editorial/gh-07-skincare-illustrative-desktop-480.webp 480w, /images/editorial/gh-07-skincare-illustrative-desktop-800.webp 800w, /images/editorial/gh-07-skincare-illustrative-desktop-1200.webp 1200w",
      width: 1200,
      height: 800,
    },
    mobile: {
      src: "/images/editorial/gh-07-skincare-illustrative-mobile-780.webp",
      srcSet:
        "/images/editorial/gh-07-skincare-illustrative-mobile-390.webp 390w, /images/editorial/gh-07-skincare-illustrative-mobile-585.webp 585w, /images/editorial/gh-07-skincare-illustrative-mobile-780.webp 780w",
      width: 780,
      height: 975,
    },
  },
};
