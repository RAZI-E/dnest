export const homepageCopy = {
  announcementBar:
    "A little happiness is on its way. Explore our chocolate collection!",

  navigation: {
    links: [
      { label: "Home", href: "/" },
      { label: "Shop Chocolates", href: "/shop" },
      { label: "Gifting", href: "/gifting" },
      { label: "Our Story", href: "/our-story" },
      { label: "Bulk Orders", href: "/bulk-orders" },
    ],
    cta: { label: "Shop Now", href: "/shop" },
  },

  hero: {
    eyebrow: "MADE FOR YOUR CHOCOLATE CRAVINGS",
    headline: "Life is better with a little chocolate.",
    body: "Rich, delicious and impossible to resist. Find your favourite chocolate moments with D Nest.",
    primaryCta: { label: "EXPLORE CHOCOLATES", href: "/shop" },
    secondaryCta: { label: "DISCOVER D NEST", href: "/our-story" },
    visualDirection:
      "An oversized chocolate bar, broken chocolate pieces, rich chocolate splash and a close-up of the actual D Nest products.",
    treatment: "Warm Ivory (#F5F0E8) with dramatic chocolate imagery",
  },

  brandIntro: {
    eyebrow: "WARNING: MAY CAUSE SERIOUS CRAVINGS",
    headline: "One bite. And you're in chocolate heaven.",
    paragraphs: [
      "That little moment when chocolate melts in your mouth. The smile after the first bite. The temptation to reach for just one more.",
      "We get it. At D Nest, we believe life's little moments deserve a little more chocolate.",
    ],
    cta: { label: "FIND YOUR FAVOURITE", href: "/shop" },
    treatment: "Z-Black (#101114) with chocolate splash",
  },

  shopCategories: {
    eyebrow: "YOUR CRAVINGS, YOUR CHOICE",
    headline: "What's your chocolate mood today?",
    body: "From everyday treats to something special, discover chocolates that make every bite worth it.",
    categories: [
      {
        name: "Peanut Chocolate Jar",
        mood: "Roasted crunch",
        href: "/products/peanut-chocolate",
      },
      {
        name: "Gulkand Chocolate Jar",
        mood: "Floral & royal",
        href: "/products/gulkand-chocolate",
      },
      {
        name: "Mix Fruit Chocolate Jar",
        mood: "Berry & tart",
        href: "/products/mix-fruit-chocolate",
      },
      {
        name: "Complete Trio Collection",
        mood: "All three flavours",
        href: "/gifting",
      },
    ],
    cta: { label: "EXPLORE ALL CHOCOLATES", href: "/shop" },
    treatment: "Clean Warm Ivory (#F5F0E8) product cards",
  },

  bestsellers: {
    eyebrow: "THE CROWD FAVOURITES",
    headline: "Some chocolates just hit different.",
    body: "Meet the favourites that deserve a spot in your chocolate stash.",
    cta: { label: "SHOP BESTSELLERS", href: "/shop" },
    treatment: "Pure White (#FFFFFF) / Warm Ivory (#F5F0E8) product grid",
  },

  brandStory: {
    eyebrow: "A LITTLE ABOUT US",
    headline: "Not just made for chocolate lovers. Made by chocolate lovers.",
    paragraphs: [
      "At D Nest, chocolate is more than a sweet treat. It's about creating little moments of happiness, bringing people closer and making ordinary days feel a little more special.",
      "As an Indian chocolate brand, we're here to make every chocolate moment a memorable one.",
    ],
    cta: { label: "GET TO KNOW US", href: "/our-story" },
    treatment: "Royal Navy (#183A63) with lifestyle imagery",
  },

  whyDnest: {
    eyebrow: "THE D NEST DIFFERENCE",
    headline: "Good chocolate. Good moments. Good reasons to come back.",
    pillars: [
      {
        title: "Made with care",
        body: "Every chocolate begins with attention to the details that matter.",
      },
      {
        title: "A treat worth sharing",
        body: "Because happiness tastes even better when shared.",
      },
      {
        title: "For every occasion",
        body: "From little personal treats to celebrations and thoughtful gifts.",
      },
      {
        title: "Made in India",
        body: "An Indian chocolate brand bringing more sweetness to everyday moments.",
      },
    ],
    treatment: "Light background (#FFFFFF / #F5F0E8) with simple icons",
  },

  gifting: {
    eyebrow: "SPREAD A LITTLE HAPPINESS",
    headline: "Some feelings are better wrapped in chocolate.",
    body: "Birthdays, celebrations, thank-yous or just-because moments. Give someone a reason to smile with D Nest chocolates.",
    cta: { label: "EXPLORE CHOCOLATE GIFTING", href: "/gifting" },
    treatment: "Deep Cocoa (#542D29) / Z-Black (#101114)",
  },

  corporateGifting: {
    eyebrow: "A SWEET WAY TO MAKE AN IMPRESSION",
    headline: "Make business moments a little sweeter.",
    paragraphs: [
      "Looking for thoughtful chocolate gifts for your employees, clients or special occasions?",
      "Let's make your next gifting experience memorable.",
    ],
    cta: { label: "ENQUIRE FOR BULK ORDERS", href: "/bulk-orders" },
    treatment: "Royal Navy (#183A63)",
  },

  socialCommunity: {
    eyebrow: "JOIN THE D NEST COMMUNITY",
    headline: "More chocolate. More smiles. More D Nest.",
    body: "Follow along for chocolate moments, delicious discoveries and a little everyday indulgence.",
    cta: { label: "FOLLOW US ON INSTAGRAM", href: "#" },
    treatment: "Clean editorial grid",
  },

  finalCta: {
    headline: "Still thinking about chocolate?",
    subhead: "We think you know what to do.",
    body: "Go ahead. Give those cravings a reason to smile.",
    cta: { label: "SHOP CHOCOLATES", href: "/shop" },
    treatment: "Z-Black (#101114) with chocolate imagery",
  },

  footer: {
    tagline: "Making everyday moments a little sweeter.",
    explore: [
      { label: "Home", href: "/" },
      { label: "Shop Chocolates", href: "/shop" },
      { label: "Gifting", href: "/gifting" },
      { label: "Our Story", href: "/our-story" },
      { label: "Bulk Orders", href: "/bulk-orders" },
    ],
    support: [
      { label: "Contact Us", href: "/contact" },
      { label: "FAQs", href: "/faq" },
      { label: "Shipping Policy", href: "/shipping-policy" },
      { label: "Returns & Refunds", href: "/returns-policy" },
      { label: "Track Your Order", href: "/contact" },
    ],
    newsletter: {
      heading: "A LITTLE SWEETNESS IN YOUR INBOX.",
      subtext:
        "Sign up to hear about our latest chocolates, updates and offers.",
      socialLine: "Follow us for more chocolate moments.",
    },
    legal: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
    copyright: "© D Nest. All rights reserved.",
  },
} as const;
