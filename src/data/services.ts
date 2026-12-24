import type { EditorialAssetId } from "./media";

export type ServiceCategoryId =
  | "haircuts-styling"
  | "hair-colour"
  | "hair-treatments"
  | "nail-services"
  | "skin-facial"
  | "makeup-bridal"
  | "grooming"
  | "manicure-pedicure";

export interface ServiceItem {
  id: string;
  name: string;
  categoryId: ServiceCategoryId;
  category: string;
  description: string;
  suitability?: string;
  prepTip?: string;
  image: EditorialAssetId | null;
  duration?: string;
  bookingEligible: boolean;
  audience?: string;
  status: "source_supported" | "draft_pending_confirmation";
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  name: string;
  summary: string;
  image: EditorialAssetId | null;
  draftStatus: "draft";
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "haircuts-styling",
    name: "Haircuts and styling",
    summary: "Tailored cuts and everyday styling for women and men.",
    image: "GH-02",
    draftStatus: "draft",
  },
  {
    id: "hair-colour",
    name: "Hair colour",
    summary: "Global colour, hand-painted balayage and custom highlights.",
    image: "GH-03",
    draftStatus: "draft",
  },
  {
    id: "hair-treatments",
    name: "Hair treatments",
    summary: "Restorative and smoothing care including Hair Botox and Nanoplastia.",
    image: "GH-04",
    draftStatus: "draft",
  },
  {
    id: "nail-services",
    name: "Nail services",
    summary: "Nail shaping, finish care and candidate nail extension enquiries.",
    image: "GH-05",
    draftStatus: "draft",
  },
  {
    id: "skin-facial",
    name: "Skin and facial services",
    summary: "Facials, D-tan treatments and hygienic waxing.",
    image: "GH-07",
    draftStatus: "draft",
  },
  {
    id: "makeup-bridal",
    name: "Makeup and bridal",
    summary: "Occasion makeup and bridal enquiries subject to salon confirmation.",
    image: "GH-06",
    draftStatus: "draft",
  },
  {
    id: "grooming",
    name: "Grooming",
    summary: "Unisex everyday grooming, clean-up and styling consultations.",
    image: "GH-02",
    draftStatus: "draft",
  },
  {
    id: "manicure-pedicure",
    name: "Manicure and pedicure",
    summary: "Dedicated hand and foot care with cuticle grooming and polish.",
    image: "GH-05",
    draftStatus: "draft",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "haircut-women",
    name: "Women's Haircut & Styling",
    categoryId: "haircuts-styling",
    category: "Haircuts and styling",
    description:
      "Consultation-led haircut shaped to your natural texture, length and daily styling routine.",
    image: "GH-01",
    bookingEligible: true,
    audience: "Women",
    status: "source_supported",
  },
  {
    id: "haircut-men",
    name: "Men's Haircut & Finish",
    categoryId: "haircuts-styling",
    category: "Haircuts and styling",
    description:
      "Clean, structured cut and finish adapted to hair density and natural growth pattern.",
    image: "GH-02",
    bookingEligible: true,
    audience: "Men",
    status: "source_supported",
  },
  {
    id: "global-hair-colour",
    name: "Global Hair Colour",
    categoryId: "hair-colour",
    category: "Hair colour",
    description:
      "Full-head colour application mixed to complement your undertone and hair condition.",
    image: "GH-03",
    bookingEligible: true,
    audience: "Unisex",
    status: "source_supported",
  },
  {
    id: "balayage",
    name: "Balayage",
    categoryId: "hair-colour",
    category: "Hair colour",
    description:
      "Hand-painted colour placement for soft, blended dimension and natural grow-out.",
    image: "GH-03",
    bookingEligible: true,
    audience: "Unisex",
    status: "source_supported",
  },
  {
    id: "highlights",
    name: "Highlights",
    categoryId: "hair-colour",
    category: "Hair colour",
    description:
      "Targeted lightness and contrast placed to frame the face and add movement.",
    image: "GH-03",
    bookingEligible: true,
    audience: "Unisex",
    status: "source_supported",
  },
  {
    id: "hair-botox",
    name: "Hair Botox",
    categoryId: "hair-treatments",
    category: "Hair treatments",
    description:
      "Deep conditioning salon treatment designed to soften frizz and improve manageability.",
    image: "GH-04",
    bookingEligible: true,
    audience: "Unisex",
    status: "source_supported",
  },
  {
    id: "nanoplastia",
    name: "Nanoplastia",
    categoryId: "hair-treatments",
    category: "Hair treatments",
    description:
      "Smoothing hair treatment focused on reducing volume and restoring surface shine.",
    image: "GH-04",
    bookingEligible: true,
    audience: "Unisex",
    status: "source_supported",
  },
  {
    id: "nail-care-polish",
    name: "Nail Care & Polish",
    categoryId: "nail-services",
    category: "Nail services",
    description:
      "Nail shaping, surface buffing and neat colour application for everyday wear.",
    image: "GH-05",
    bookingEligible: true,
    audience: "Unisex",
    status: "source_supported",
  },
  {
    id: "nail-extensions-candidate",
    name: "Nail Extensions",
    categoryId: "nail-services",
    category: "Nail services",
    description:
      "Candidate nail extension service listed for menu verification; confirm availability directly with the salon.",
    image: "GH-05",
    bookingEligible: false,
    audience: "Draft",
    status: "draft_pending_confirmation",
  },
  {
    id: "facials",
    name: "Facials",
    categoryId: "skin-facial",
    category: "Skin and facial services",
    description:
      "Cleansing and hydrating facial care selected around your skin's current needs.",
    image: "GH-07",
    bookingEligible: true,
    audience: "Unisex",
    status: "source_supported",
  },
  {
    id: "d-tan",
    name: "D-Tan",
    categoryId: "skin-facial",
    category: "Skin and facial services",
    description:
      "Gentle surface brightening treatment to even out sun-exposed skin tone.",
    image: "GH-07",
    bookingEligible: true,
    audience: "Unisex",
    status: "source_supported",
  },
  {
    id: "waxing",
    name: "Waxing",
    categoryId: "skin-facial",
    category: "Skin and facial services",
    description:
      "Hygienic hair removal with attention to comfort and calm post-care.",
    image: "GH-07",
    bookingEligible: true,
    audience: "Unisex",
    status: "source_supported",
  },
  {
    id: "occasion-makeup",
    name: "Occasion Makeup",
    categoryId: "makeup-bridal",
    category: "Makeup and bridal",
    description:
      "Event and occasion makeup tailored to your features, lighting and preferences.",
    image: "GH-06",
    bookingEligible: true,
    audience: "Unisex",
    status: "source_supported",
  },
  {
    id: "bridal-makeup-candidate",
    name: "Bridal Makeup Enquiry",
    categoryId: "makeup-bridal",
    category: "Makeup and bridal",
    description:
      "Draft bridal category item awaiting client confirmation of packages and trial availability.",
    image: "GH-06",
    bookingEligible: false,
    audience: "Draft",
    status: "draft_pending_confirmation",
  },
  {
    id: "grooming-session",
    name: "Unisex Grooming & Cut Consultation",
    categoryId: "grooming",
    category: "Grooming",
    description:
      "Focused grooming appointment covering haircut maintenance, tidy-up and everyday hair care.",
    image: "GH-02",
    bookingEligible: true,
    audience: "Unisex",
    status: "source_supported",
  },
  {
    id: "manicure",
    name: "Manicure",
    categoryId: "manicure-pedicure",
    category: "Manicure and pedicure",
    description:
      "Nail shaping, cuticle care and hand grooming with a clean or polished finish.",
    image: "GH-05",
    bookingEligible: true,
    audience: "Unisex",
    status: "source_supported",
  },
  {
    id: "pedicure",
    name: "Pedicure",
    categoryId: "manicure-pedicure",
    category: "Manicure and pedicure",
    description:
      "Restorative foot soak, nail care and exfoliation for comfortable, neat feet.",
    image: "GH-05",
    bookingEligible: true,
    audience: "Unisex",
    status: "source_supported",
  },
];

export const CONSULTATION_OPTION = {
  id: "consultation",
  name: "I'm not sure yet — Consultation request",
};
