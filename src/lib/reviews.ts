export type Review = {
  name: string;
  city: string;
  flavourSlug: string;
  flavourLabel: string;
  text: string;
  rating: number;
};

export type HappyFace = {
  name: string;
  city: string;
  caption: string;
  image: string;
};

export type InfluencerReel = {
  id: string;
  handle: string;
  name: string;
  title: string;
  flavourTag: string;
  duration: string;
  thumbnail: string;
  quote: string;
};

export const reviews: Review[] = [
  {
    name: "Priya S.",
    city: "Mumbai",
    flavourSlug: "peanut-chocolate",
    flavourLabel: "Peanut Chocolate Jar",
    rating: 5,
    text: "The peanut chocolate jar is absolutely divine! Rich, creamy, and not too sweet. My whole family loved it and we've already re-ordered.",
  },
  {
    name: "Rahul M.",
    city: "Pune",
    flavourSlug: "gulkand-chocolate",
    flavourLabel: "Gulkand Chocolate Jar",
    rating: 5,
    text: "Gulkand chocolate is a unique combination I'd never tried before. The rose petal preserve blends perfectly with the dark chocolate. Beautifully crafted!",
  },
  {
    name: "Anjali K.",
    city: "Bengaluru",
    flavourSlug: "mix-fruit-chocolate",
    flavourLabel: "Mix Fruit Chocolate Jar",
    rating: 5,
    text: "Ordered the mix fruit box as a gift and the recipient couldn't stop raving about it. The packaging is gorgeous and the chocolates taste homemade — in the best way.",
  },
  {
    name: "Deepak R.",
    city: "Delhi",
    flavourSlug: "peanut-chocolate",
    flavourLabel: "Peanut Chocolate Jar",
    rating: 5,
    text: "Super easy ordering on WhatsApp and delivery was quick. The chocolates are fresh, indulgent, and genuinely made with love. Will definitely order again!",
  },
];

export const happyFaces: HappyFace[] = [
  {
    name: "Meera & Family",
    city: "Pune",
    caption: "Weekend dessert table with the 500g glass jar",
    image: "/images/happy-customer-1.jpg",
  },
  {
    name: "Aarav & Diya",
    city: "Mumbai",
    caption: "Midnight chocolate cravings sorted",
    image: "/images/happy-customer-2.jpg",
  },
  {
    name: "Small-Batch Kitchen",
    city: "India",
    caption: "Hand-poured warm into reusable glass jars",
    image: "/images/story-craft.jpg",
  },
  {
    name: "Festive Gifting",
    city: "Jaipur",
    caption: "Ready for Diwali & family celebrations",
    image: "/images/gifting-box.jpg",
  },
];

export const influencerReels: InfluencerReel[] = [
  {
    id: "reel-peanut-taste",
    handle: "@cravewithriya",
    name: "Riya Malhotra",
    title: "First spoon of Peanut Chocolate",
    flavourTag: "Peanut Chocolate",
    duration: "0:24",
    thumbnail: "/images/influencer-reel-1.jpg",
    quote:
      "The crunch of slow-roasted peanuts inside pure cocoa butter chocolate is unreal — zero waxy aftertaste.",
  },
  {
    id: "reel-break-open",
    handle: "@mumbaiplates",
    name: "Kabir Sethi",
    title: "Breaking open the batch",
    flavourTag: "Peanut & Cocoa",
    duration: "0:18",
    thumbnail: "/images/peanut-broken.jpg",
    quote:
      "Look at that snap and roasted peanut ratio. Easily our favourite homemade chocolate jar right now.",
  },
  {
    id: "reel-pour-melt",
    handle: "@sweettoothindia",
    name: "Neha Kapoor",
    title: "How D Nest jars are poured",
    flavourTag: "Small-Batch Craft",
    duration: "0:31",
    thumbnail: "/images/hero-mobile-craving.jpg",
    quote:
      "Real Shahi gulkand, cranberries, and pure cocoa butter — you can literally taste the difference.",
  },
  {
    id: "reel-unboxing",
    handle: "@giftingedit.in",
    name: "Tanvi Deshmukh",
    title: "Unboxing the Trio Gift Box",
    flavourTag: "Gifting Trio",
    duration: "0:27",
    thumbnail: "/images/happy-customer-1.jpg",
    quote:
      "Heavy glass jars, ribboned box, and 100% vegetarian — my go-to gift for every celebration.",
  },
];
