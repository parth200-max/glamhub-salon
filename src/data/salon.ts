export interface SalonInfo {
  name: string;
  publicBusinessName: string;
  tagline: string;
  area: string;
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    postalCode: string;
    full: string;
    normalizationNote: string;
  };
  phone: {
    display: string;
    href: string;
  };
  hours: {
    days: string;
    time: string;
    summary: string;
    holidayNote: string;
  };
  links: {
    instagram: string;
    instagramHandle: string;
    whatsapp: string;
    googleMaps: string;
  };
  policies: {
    pricingNote: string;
    demoBookingNotice: string;
    demoBookingResult: string;
    illustrativeDisclosure: string;
    interiorPendingNote: string;
  };
}

export const SALON_INFO: SalonInfo = {
  name: "GlamHub Salon",
  publicBusinessName: "Glam Hub Unisex Salon",
  tagline: "Unisex hair, beauty and grooming in GTB Nagar, Mumbai.",
  area: "GTB Nagar / Sion, Mumbai",
  address: {
    line1: "Hubtown Vedanta, Shop No. 7, A Wing",
    line2: "Sardar Nagar 4, GTB Nagar, Koliwada, Sion",
    city: "Mumbai",
    state: "Maharashtra",
    postalCode: "400037",
    full: "Hubtown Vedanta, Shop No. 7, A Wing, Sardar Nagar 4, GTB Nagar, Koliwada, Sion, Mumbai, Maharashtra 400037",
    normalizationNote: "Address details based on public Google Business listing.",
  },
  phone: {
    display: "+91 93724 82744",
    href: "tel:+919372482744",
  },
  hours: {
    days: "Monday – Sunday",
    time: "10:00 AM – 9:00 PM",
    summary: "Open daily, 10:00 AM – 9:00 PM",
    holidayNote: "Hours may vary on public holidays; call ahead to confirm.",
  },
  links: {
    instagram: "https://www.instagram.com/glamhub_salon/?hl=en",
    instagramHandle: "@glamhub_salon",
    whatsapp: "https://wa.me/message/ZEZJVCMZ6ONTC1",
    googleMaps: "https://share.google/5gq9T9DEEjwzoAlZY",
  },
  policies: {
    pricingNote: "Contact the salon for pricing.",
    demoBookingNotice:
      "This is a demo booking flow. Your details are not sent to the salon or stored.",
    demoBookingResult:
      "Demo complete. No appointment has been sent or reserved.",
    illustrativeDisclosure:
      "Editorial imagery created for this demo. Not GlamHub client results.",
    interiorPendingNote:
      "Photographs of the actual salon interior are pending client approval.",
  },
};

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Services", href: "#services" },
  { label: "Inspiration", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Visit", href: "#visit" },
];
