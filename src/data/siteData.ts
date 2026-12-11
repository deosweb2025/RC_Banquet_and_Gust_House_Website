import { assets } from "./assets";

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  description: string;
  image: string;
  highlights: string[];
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  category: "Stage & Decor" | "Banquet Hall" | "Dining & Buffet" | "Exterior & Mandap";
}

export const siteData = {
  company: {
    name: "R C BANQUET AND GUEST HOUSE",
    shortName: "R C BANQUET AND GUEST HOUSE",
    fullTitle: "R C BANQUET AND GUEST HOUSE",
    proprietor: "Suvankar Das",
    established: "21.06.2018",
    establishedReadable: "21st June 2018",
    tagline: "Timeless Celebrations in the Heart of Kalikapur",
    description:
      "Established on 21.06.2018 at 841/A Rupanjali Park, Kalikapur Road, Kolkata-78, R C BANQUET AND GUEST HOUSE offers complete budget-friendly event arrangements with personal face-to-face consultation.",
    logo: assets.logo,
  },

  navigation: [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Services", path: "/services" },
    { label: "Gallery", path: "/gallery" },
    { label: "Contact", path: "/contact" },
  ],

  contact: {
    phones: ["7980964744", "6291226706"],
    primaryPhone: "7980964744",
    secondaryPhone: "6291226706",
    whatsapp: "917980964744",
    email: "sdas.20697@gmail.com",
    consultationNote:
      "We provide all package details, customization options, and budget planning face-to-face with our clients at the venue.",
  },

  location: {
    addressLine1: "841/A Rupanjali Park, Kalikapur Road",
    landmark: "Kalikapur",
    city: "Kolkata",
    state: "West Bengal",
    pincode: "700078",
    shortAddress:
      "841/A Rupanjali Park, Kalikapur Road (Landmark - Kalikapur), Kolkata, West Bengal - 700078",
    mapEmbedUrl:
      "https://www.google.com/maps?q=841/A+Rupanjali+Park+Kalikapur+Road+Kolkata+700078&output=embed",
    mapDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=841%2FA+Rupanjali+Park+Kalikapur+Road+Kolkata+700078",
  },

  social: {
    facebook: "https://www.facebook.com/share/1CoiBgWxqR/?mibextid=wwXIfr",
  },

  home: {
    hero: {
      eyebrow: "Est. 21.06.2018 • Kalikapur Road, Kolkata",
      heading: "Where Every Celebration Becomes a Cherished Memory",
      description:
        "An elegant air-conditioned venue for weddings, receptions, and family celebrations in Kalikapur, Kolkata.",
      primaryCta: { label: "Explore Our Services", path: "/services" },
      secondaryCta: { label: "Book a Face-to-Face Visit", path: "/contact" },
      slides: [
        {
          image: assets.enhanced.hero1,
          caption: "A warmly illuminated celebration entrance",
        },
        {
          image: assets.enhanced.hero2,
          caption: "Chandelier-lit banquet hall",
        },
        {
          image: assets.enhanced.hero3,
          caption: "Floral stage and celebration seating",
        },
      ],
    },

    specialSection: {
      eyebrow: "The R C Promise",
      heading: "Complete Budget-Friendly Hospitality, Tailored in Person",
      description:
        "From your very first walkthrough to the final farewell, we believe in honest, face-to-face planning. Our all-inclusive budget packages take care of every essential detail so your family can celebrate stress-free.",
      pillars: [
        {
          label: "Established",
          value: "21.06.2018",
          detail: "Trusted in Kalikapur, Kolkata",
        },
        {
          label: "All-Inclusive Budget",
          value: "7+ Essentials",
          detail: "Decor, furniture, sound, power & more",
        },
        {
          label: "Personal Consultation",
          value: "Face-to-Face",
          detail: "Transparent details shared in person",
        },
        {
          label: "Seamless Access",
          value: "Lift & Parking",
          detail: "Dedicated lift man & security",
        },
      ],
    },

    aboutPreview: {
      eyebrow: "Our Heritage",
      heading: "A Welcoming Venue Built on Trust Since 2018",
      description:
        "Located at 841/A Rupanjali Park on Kalikapur Road, Kolkata-78, R C BANQUET AND GUEST HOUSE has been hosting memorable gatherings since 21st June 2018. We combine spacious air-conditioned halls, rooftop mandap options, and warm personal attention.",
      images: [assets.images.pic47, assets.images.pic48],
    },

    cta: {
      eyebrow: "Plan Your Occasion",
      heading: "Meet Us Face-to-Face to Craft Your Ideal Budget Package",
      description:
        "Call us or visit 841/A Rupanjali Park, Kalikapur Road, Kolkata-78 to tour the banquet hall, discuss your event date, and review all inclusive arrangements in person.",
    },
  },

  about: {
    eyebrow: "About R C BANQUET AND GUEST HOUSE",
    heading: "Hosting Kolkata’s Joyous Gatherings Since 21.06.2018",
    story: [
      "Founded on 21st June 2018, R C BANQUET AND GUEST HOUSE was established with a clear purpose: to give families in Kalikapur and across Kolkata a clean, well-appointed, and genuinely budget-friendly venue without hidden surprises.",
      "Every event at our venue is planned through direct, face-to-face conversations. We walk you through the banquet hall, dining area, rooftop mandap space, and guest house facilities in person so you know exactly what is included in your budget.",
      "From complete floral and lighting decorations to covered chairs, tables, sofas, tea tables, sound system, car parking, security, dedicated lift man, and generator backup — every operational detail is handled by our on-site team.",
    ],
    values: [
      {
        title: "Transparent Budget Planning",
        detail:
          "We sit down face-to-face with every client to tailor decorations, seating, and amenities cleanly within your planned budget.",
      },
      {
        title: "End-to-End Comfort",
        detail:
          "Air-conditioned halls, uninterrupted generator power backup, and a dedicated lift man ensure effortless comfort for elders and guests.",
      },
      {
        title: "Safety & Convenience",
        detail:
          "Dedicated car parking and attentive on-site security keep your celebration smooth from guest arrival to departure.",
      },
    ],
    images: {
      main: assets.enhanced.aboutHeader,
      secondary: assets.images.pic50,
      terrace: assets.images.pic51,
    },
  },

  services: [
    {
      slug: "all-decorations-and-stage",
      title: "Complete Venue & Stage Decorations",
      shortTitle: "All Decorations",
      category: "Ambience & Styling",
      summary:
        "Floral arches, chandelier stage backdrops, illuminated entrance gates, and rooftop mandap setups tailored to your occasion.",
      description:
        "Our budget package includes full venue decoration — from grand floral entrance gates and warm LED facade lighting to richly draped reception stages, chandelier arches, and traditional rooftop mandap styling.",
      image: assets.images.pic23,
      highlights: [
        "Floral & chandelier stage backdrop",
        "Grand entrance gate & building lighting",
        "Rooftop mandap & ceremony drapery",
        "Buffet counter & hall ceiling decor",
      ],
    },
    {
      slug: "seating-sofas-and-covered-furniture",
      title: "Chairs, Tables, Sofas & Tea Tables with Covers",
      shortTitle: "Furnishings & Covers",
      category: "Seating & Lounge",
      summary:
        "Freshly draped chairs, round dining tables, ceremonial stage sofas, and covered tea tables arranged for guest comfort.",
      description:
        "We provide neatly fitted chair covers, coordinated table linens, plush velvet stage sofas, and covered tea tables so every corner of the hall looks cohesive and welcoming.",
      image: assets.images.pic43,
      highlights: [
        "Chairs with tailored fabric covers & sashes",
        "Dining & buffet tables with matching drapes",
        "Velvet stage sofa for bride, groom & guests",
        "Tea tables with clean covers",
      ],
    },
    {
      slug: "sound-system-and-lighting",
      title: "In-House Sound System & Illumination",
      shortTitle: "Sound System",
      category: "Audio & Ambience",
      summary:
        "Clear, balanced sound system for ceremonial announcements, background music, and evening celebrations.",
      description:
        "Keep the atmosphere lively and announcements crisp with our included sound system setup, paired with warm chandelier and recessed ceiling illumination throughout the hall.",
      image: assets.images.pic30,
      highlights: [
        "Hall-wide sound system included in budget",
        "Clear audio for rituals & announcements",
        "Warm chandelier & spotlight ambiance",
        "Outdoor facade & gate illumination",
      ],
    },
    {
      slug: "car-parking-and-security",
      title: "Car Parking & Dedicated Security",
      shortTitle: "Parking & Security",
      category: "Guest Safety",
      summary:
        "Organized car parking assistance and vigilant security personnel for worry-free arrival and departure.",
      description:
        "Your guests can arrive comfortably at 841/A Rupanjali Park with dedicated car parking support and on-site security monitoring throughout your function.",
      image: assets.images.pic52,
      highlights: [
        "Dedicated car parking facility",
        "On-site security personnel",
        "Smooth guest entry & exit management",
        "CCTV-monitored banquet interiors",
      ],
    },
    {
      slug: "lift-man-and-generator-backup",
      title: "Lift Man & Uninterrupted Generator Backup",
      shortTitle: "Lift Man & Generator",
      category: "Operations & Power",
      summary:
        "Dedicated lift operator for effortless floor access and full generator backup so your event never pauses.",
      description:
        "Senior family members and guests enjoy smooth vertical access with our full-time lift man, while our heavy-duty generator ensures uninterrupted lighting, AC, and sound.",
      image: assets.images.pic26,
      highlights: [
        "Trained lift man on duty throughout the event",
        "Full generator power backup",
        "Air-conditioned banquet floors",
        "Zero interruption to lighting or sound",
      ],
    },
    {
      slug: "buffet-and-dining-arrangement",
      title: "Buffet & Dining Hall Setup",
      shortTitle: "Dining & Buffet",
      category: "Hospitality",
      summary:
        "Spacious dining layout with brass chafing dish counters, draped buffet tables, and organized guest seating.",
      description:
        "Designed for smooth guest flow, our dining zone features dedicated buffet counters, salad & dessert presentation tables, and comfortable round-table seating.",
      image: assets.images.pic36,
      highlights: [
        "Dedicated buffet & salad counter setup",
        "Spacious air-conditioned dining floor",
        "Organized round-table & chair clusters",
        "Clean handwash & service access",
      ],
    },
  ] as ServiceItem[],

  gallery: {
    photos: [
      { id: "p9", src: assets.images.pic9, alt: "R C BANQUET AND GUEST HOUSE illuminated exterior & floral entrance gate", category: "Exterior & Mandap" },
      { id: "p8", src: assets.images.pic8, alt: "Red and gold floral stage with crystal chandeliers and sofa", category: "Stage & Decor" },
      { id: "p20", src: assets.images.pic20, alt: "Floral arch stage backdrop with fairy lights and velvet sofa", category: "Stage & Decor" },
      { id: "p18", src: assets.images.pic18, alt: "Rooftop mandap setup with chandeliers and colorful mural", category: "Exterior & Mandap" },
      { id: "p14", src: assets.images.pic14, alt: "Spacious air-conditioned banquet hall with ceiling chandeliers", category: "Banquet Hall" },
      { id: "p12", src: assets.images.pic12, alt: "Banquet hall seating and buffet counter view", category: "Banquet Hall" },
      { id: "p16", src: assets.images.pic16, alt: "Yellow draped chairs and round tables inside the hall", category: "Banquet Hall" },
      { id: "p2", src: assets.images.pic2, alt: "Brass chafing dishes on draped buffet table", category: "Dining & Buffet" },
      { id: "p3", src: assets.images.pic3, alt: "Evening buffet counter under pendant lights", category: "Dining & Buffet" },
      { id: "p4", src: assets.images.pic4, alt: "Decorated salad and buffet counter with golden accents", category: "Dining & Buffet" },
      { id: "p1", src: assets.images.pic1, alt: "Buffet station with traditional idol backdrop", category: "Dining & Buffet" },
      { id: "p5", src: assets.images.pic5, alt: "Full length view of banquet dining hall", category: "Banquet Hall" },
      { id: "p6", src: assets.images.pic6, alt: "Banquet interior seating arrangement", category: "Banquet Hall" },
      { id: "p7", src: assets.images.pic7, alt: "Stage and hall lighting preparation", category: "Stage & Decor" },
      { id: "p10", src: assets.images.pic10, alt: "Decorated banquet hall entrance and reception area", category: "Stage & Decor" },
      { id: "p11", src: assets.images.pic11, alt: "Dining hall seating and table covers", category: "Banquet Hall" },
      { id: "p13", src: assets.images.pic13, alt: "Buffet service and guest dining setup", category: "Dining & Buffet" },
      { id: "p15", src: assets.images.pic15, alt: "Banquet hall interior with warm lighting", category: "Banquet Hall" },
      { id: "p17", src: assets.images.pic17, alt: "Covered chairs and dining tables arrangement", category: "Banquet Hall" },
      { id: "p19", src: assets.images.pic19, alt: "Rooftop celebration and mandap lighting", category: "Exterior & Mandap" },
      { id: "p21", src: assets.images.pic21, alt: "Venue interior floral and fabric drapery", category: "Stage & Decor" },
      { id: "p22", src: assets.images.pic22, alt: "Grand red and pink draped entrance corridor", category: "Stage & Decor" },
      { id: "p23", src: assets.images.pic23, alt: "Covered entrance corridor with pink drapery and floral decoration", category: "Stage & Decor" },
      { id: "p24", src: assets.images.pic24, alt: "Illuminated floral entrance canopy at night", category: "Exterior & Mandap" },
      { id: "p25", src: assets.images.pic25, alt: "Decorated banquet entrance with red and gold lights", category: "Exterior & Mandap" },
      { id: "p26", src: assets.images.pic26, alt: "Banquet dining area with round tables and chandelier lights", category: "Banquet Hall" },
      { id: "p27", src: assets.images.pic27, alt: "Banquet hall dining tables beneath warm pendant lights", category: "Banquet Hall" },
      { id: "p28", src: assets.images.pic28, alt: "Banquet dining space with decorated tables and chandeliers", category: "Banquet Hall" },
      { id: "p29", src: assets.images.pic29, alt: "Chandelier-lit banquet hall with colorful event decor", category: "Banquet Hall" },
      { id: "p30", src: assets.images.pic30, alt: "Crystal chandelier in the banquet hall", category: "Banquet Hall" },
      { id: "p31", src: assets.images.pic31, alt: "Outdoor lawn and decorated venue wall", category: "Exterior & Mandap" },
      { id: "p32", src: assets.images.pic32, alt: "Green outdoor lawn with a small event platform", category: "Exterior & Mandap" },
      { id: "p33", src: assets.images.pic33, alt: "Banquet venue sign illuminated at night", category: "Exterior & Mandap" },
      { id: "p34", src: assets.images.pic34, alt: "Outdoor lawn with a red event platform", category: "Exterior & Mandap" },
      { id: "p35", src: assets.images.pic35, alt: "Decorated food service counter during an event", category: "Dining & Buffet" },
      { id: "p36", src: assets.images.pic36, alt: "Banquet room arranged with buffet and service tables", category: "Dining & Buffet" },
      { id: "p37", src: assets.images.pic37, alt: "Guests and dining tables in the banquet hall", category: "Dining & Buffet" },
      { id: "p38", src: assets.images.pic38, alt: "Guests seated in the decorated dining hall", category: "Dining & Buffet" },
      { id: "p39", src: assets.images.pic39, alt: "Floral stage with a sofa and colorful backdrop", category: "Stage & Decor" },
      { id: "p40", src: assets.images.pic40, alt: "Covered dining table arranged for an event", category: "Dining & Buffet" },
      { id: "p41", src: assets.images.pic41, alt: "Banquet service table arranged in a bright room", category: "Dining & Buffet" },
      { id: "p42", src: assets.images.pic42, alt: "Event buffet table with red and gold draping", category: "Dining & Buffet" },
      { id: "p43", src: assets.images.pic43, alt: "Decorated stage seating with covered chairs", category: "Stage & Decor" },
      { id: "p44", src: assets.images.pic44, alt: "Guests at a celebration inside the banquet hall", category: "Banquet Hall" },
      { id: "p45", src: assets.images.pic45, alt: "Sculpted decorative wall panel inside the venue", category: "Stage & Decor" },
      { id: "p46", src: assets.images.pic46, alt: "Detailed relief artwork on an interior wall", category: "Stage & Decor" },
      { id: "p47", src: assets.images.pic47, alt: "Small banquet dining room with round tables", category: "Banquet Hall" },
      { id: "p48", src: assets.images.pic48, alt: "Dining room arranged with covered tables and chairs", category: "Dining & Buffet" },
      { id: "p49", src: assets.images.pic49, alt: "Decorative sculpture displayed inside the venue", category: "Stage & Decor" },
      { id: "p50", src: assets.images.pic50, alt: "Banquet hall arranged for a dining event", category: "Banquet Hall" },
      { id: "p51", src: assets.images.pic51, alt: "Dining hall setup with covered tables", category: "Dining & Buffet" },
      { id: "p52", src: assets.images.pic52, alt: "Colorfully illuminated decorated entrance at night", category: "Exterior & Mandap" },
      { id: "p53", src: assets.images.pic53, alt: "Sculpted wall artwork in a warmly lit alcove", category: "Stage & Decor" },
      { id: "p54", src: assets.images.pic54, alt: "Pink floral entrance and celebration stage outdoors", category: "Exterior & Mandap" },
      { id: "p55", src: assets.images.pic55, alt: "Colorful mural beside the outdoor celebration lawn", category: "Exterior & Mandap" },
      { id: "p56", src: assets.images.pic56, alt: "Decorated celebration stage with a white throne chair", category: "Stage & Decor" },
      { id: "p57", src: assets.images.pic57, alt: "Floral mandap detail with hanging lights", category: "Stage & Decor" },
      { id: "p58", src: assets.images.pic58, alt: "Outdoor mandap seating beneath a decorated canopy", category: "Exterior & Mandap" },
      { id: "p59", src: assets.images.pic59, alt: "Decorated mandap walkway with covered seating", category: "Exterior & Mandap" },
      { id: "p60", src: assets.images.pic60, alt: "Mandap framed by lawn greenery and event decor", category: "Exterior & Mandap" },
    ] as GalleryPhoto[],
    videos: assets.videos,
  },

  seo: {
    home: {
      title: "R C BANQUET AND GUEST HOUSE | Kalikapur, Kolkata",
      description:
        "Established 21.06.2018 at 841/A Rupanjali Park, Kalikapur Road, Kolkata-78. Budget-friendly banquet hall with decorations, chairs, tables, sofas, sound, parking, security, lift man & generator.",
    },
    about: {
      title: "About Us | R C BANQUET AND GUEST HOUSE",
      description:
        "Learn about R C BANQUET AND GUEST HOUSE, established 21.06.2018 in Kalikapur, Kolkata. Transparent face-to-face consultation and complete event hospitality.",
    },
    services: {
      title: "Services & Budget Package | R C BANQUET AND GUEST HOUSE",
      description:
        "All-inclusive budget banquet services: decorations, chairs, tables, sofas, tea tables with covers, sound system, car parking, security, lift man & generator.",
    },
    gallery: {
      title: "Photo & Video Gallery | R C BANQUET AND GUEST HOUSE",
      description:
        "Explore 60 real photos and 8 walkthrough videos of R C BANQUET AND GUEST HOUSE, stage decor, dining hall, and rooftop mandap in Kalikapur, Kolkata.",
    },
    contact: {
      title: "Contact & Location | R C BANQUET AND GUEST HOUSE",
      description:
        "Visit 841/A Rupanjali Park, Kalikapur Road, Kolkata-78 or call 7980964744 / 6291226706 for face-to-face banquet booking & details.",
    },
  },
};
