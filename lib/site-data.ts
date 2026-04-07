export const navLinks = [
  { label: "Cabins", href: "cabins" },
  { label: "Experiences", href: "experiences" },
  { label: "Gallery", href: "gallery" },
  { label: "About", href: "about" },
  { label: "Amenities", href: "amenities" },
  { label: "Activities", href: "activities" },
  { label: "FAQ", href: "faq" },
  { label: "Contact", href: "contact" }
] as const;

export const heroStats = [
  { label: "Private Luxury Cabins", value: 12, suffix: "+" },
  { label: "Average Guest Rating", value: 4.9, suffix: "/5" },
  { label: "Forest Acres of Quiet", value: 240, suffix: "" }
] as const;

export const featuredCabins = [
  {
    name: "Pine Hollow Cabin",
    price: "$320",
    per: "night",
    image:
      "https://source.unsplash.com/1400x900/?luxury,mountain,cabin,exterior,woods",
    description:
      "A warm timber hideaway wrapped in evergreens, with a cedar deck hot tub and sunrise valley views.",
    guests: 4,
    bedrooms: 2,
    baths: 2,
    amenities: ["Private hot tub", "Fireplace", "Fiber Wi-Fi"]
  },
  {
    name: "Summit Glass Lodge",
    price: "$460",
    per: "night",
    image:
      "https://source.unsplash.com/1400x900/?modern,glass,cabin,mountains,panoramic",
    description:
      "Floor-to-ceiling windows, alpine panoramas, and a design-forward interior made for romantic weekends.",
    guests: 6,
    bedrooms: 3,
    baths: 2,
    amenities: ["Sauna", "Chef kitchen", "Work lounge"]
  },
  {
    name: "Cedar Peak Retreat",
    price: "$390",
    per: "night",
    image:
      "https://source.unsplash.com/1400x900/?cozy,cabin,forest,mountains,fireplace",
    description:
      "Balanced for family stays with spacious social areas, starlit evenings, and direct trail access.",
    guests: 5,
    bedrooms: 3,
    baths: 2,
    amenities: ["Family layout", "Outdoor lounge", "Smart TV"]
  }
] as const;

export const experiences = [
  {
    title: "Panoramic mountain views",
    description: "Wake up to layered ridgelines, misty forests, and cinematic sunsets from your own terrace."
  },
  {
    title: "Private outdoor hot tubs",
    description: "Unwind beneath open skies with mountain air, warm jets, and complete privacy at golden hour."
  },
  {
    title: "Wood-burning fireplaces",
    description: "Slow evenings feel effortless with crackling fires, natural textures, and curated cabin comfort."
  },
  {
    title: "Fast Wi-Fi and remote work setup",
    description: "Stay connected with stable high-speed internet, dedicated desks, and peaceful focus zones."
  },
  {
    title: "Self check-in convenience",
    description: "Arrive on your own schedule with secure digital access and a seamless guest welcome flow."
  },
  {
    title: "Curated local experiences",
    description: "From private guides to fireside wine tastings, every stay can be tailored to your pace."
  }
] as const;

export const galleryImages = [
  {
    src: "https://source.unsplash.com/1200x1400/?mountain,cabin,winter,luxury",
    alt: "Snow-covered luxury cabin among pines"
  },
  {
    src: "https://source.unsplash.com/1200x900/?cabin,interior,fireplace,luxury",
    alt: "Warm interior with fireplace"
  },
  {
    src: "https://source.unsplash.com/1200x1100/?forest,mountain,sunrise,view",
    alt: "Mountain sunrise over forest"
  },
  {
    src: "https://source.unsplash.com/1200x900/?outdoor,hot,tub,mountains",
    alt: "Outdoor hot tub with mountain views"
  },
  {
    src: "https://source.unsplash.com/1200x1100/?cozy,bedroom,cabin,design",
    alt: "Premium king bedroom in cabin"
  },
  {
    src: "https://source.unsplash.com/1200x900/?mountain,lodge,terrace,night",
    alt: "Cabin terrace at dusk"
  }
] as const;

export const amenities = [
  "Private hot tub",
  "Mountain views",
  "Fireplace",
  "King-size beds",
  "Fully equipped kitchen",
  "Pet-friendly options",
  "Smart TV",
  "High-speed internet",
  "Hiking trails nearby",
  "Sauna in selected cabins"
] as const;

export const testimonials = [
  {
    name: "Olivia Bennett",
    location: "Denver, Colorado",
    rating: 5,
    quote:
      "Everpine felt like a private alpine sanctuary. Every detail was thoughtful, and the sunrise from the deck was unforgettable."
  },
  {
    name: "Lucas and Emma Rivera",
    location: "Austin, Texas",
    rating: 5,
    quote:
      "We booked a romantic weekend and extended our stay by two nights. The hot tub, fireplace, and stillness were pure luxury."
  },
  {
    name: "Maya Chen",
    location: "Seattle, Washington",
    rating: 5,
    quote:
      "I worked remotely during the week and relaxed on trails in the evenings. Fast internet, beautiful interiors, and total calm."
  },
  {
    name: "Daniel Foster",
    location: "Chicago, Illinois",
    rating: 5,
    quote:
      "Family-friendly, quiet, and elevated in every way. The cabin looked even better in person and service was excellent."
  }
] as const;

export const activities = [
  {
    title: "Hiking Trails",
    description: "Guided and self-paced routes through alpine forests and scenic ridgelines.",
    image: "https://source.unsplash.com/1000x800/?mountain,hiking,trail"
  },
  {
    title: "Ski Slopes",
    description: "Premier seasonal runs and private transfer options within easy reach.",
    image: "https://source.unsplash.com/1000x800/?ski,mountains,resort"
  },
  {
    title: "Horseback Riding",
    description: "Sunset rides through pine valleys with local ranch partners.",
    image: "https://source.unsplash.com/1000x800/?horseback,mountains"
  },
  {
    title: "Lake Kayaking",
    description: "Crystal waters, calm mornings, and curated gear for two or family trips.",
    image: "https://source.unsplash.com/1000x800/?kayak,mountain,lake"
  },
  {
    title: "Fine Dining",
    description: "Chef-led tasting rooms and locally sourced menus minutes from the cabins.",
    image: "https://source.unsplash.com/1000x800/?fine,dining,restaurant"
  },
  {
    title: "Stargazing Nights",
    description: "Low-light skies, blanket setups, and warm late-night tea by the fire pit.",
    image: "https://source.unsplash.com/1000x800/?stargazing,mountains,night"
  }
] as const;

export const faqs = [
  {
    question: "How do I reserve a cabin directly?",
    answer:
      "Select your dates, choose your preferred cabin, and complete your reservation online. You will receive confirmation and arrival details instantly by email."
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Cancellations made 14 days before arrival receive a full refund. Within 14 days, we provide a 50% refund unless dates are rebooked."
  },
  {
    question: "Are pets allowed?",
    answer:
      "Yes. Select cabins are pet-friendly and include dedicated pet amenities. Please mention pets while booking so we can prepare your stay accordingly."
  },
  {
    question: "What time is check-in and check-out?",
    answer:
      "Check-in begins at 3:00 PM and check-out is at 11:00 AM. Early arrivals can be arranged based on availability."
  },
  {
    question: "Are hot tubs available year-round?",
    answer:
      "Yes. Our private hot tubs are maintained throughout every season and include enhanced winter servicing for snowy months."
  },
  {
    question: "Is the property accessible during winter weather?",
    answer:
      "Roads are maintained daily during the season. We share weather-ready arrival instructions and optional transport recommendations before check-in."
  }
] as const;

