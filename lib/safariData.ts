export interface SafariPackage {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  image: string;
  heroImage: string;
  duration: string;
  time: string;
  highlights: string[];
  included: string[];
}

export const safariPackages: SafariPackage[] = [
  {
    slug: "morning",
    title: "Morning Safari",
    subtitle: "The Awakening Wilderness",
    description: "Watch Yala come to life during the cooler morning hours, when the softer light and early activity create excellent conditions for wildlife observation and photography.",
    longDescription: "Our Morning Yala Safari begins at 5:30 AM and runs until 10:30 AM. The cooler early hours can offer good opportunities to observe elephants, birdlife and other wildlife, with possible leopard sightings depending entirely on natural animal movement. Your private 4x4 safari jeep gives your group a comfortable way to explore Yala while our experienced driver plans the route according to current park conditions and recent wildlife activity.",
    image: "/images/yala-national-park/yala-national-park-sri-lanka-image1.jpg",
    heroImage: "/images/yala-national-park/yala-national-park-sri-lanka-image2.jpg",
    duration: "5 Hours",
    time: "5:30 AM – 10:30 AM",
    highlights: [
      "Sunrise wildlife photography",
      "Possible leopard sightings",
      "Birdwatching during the cooler morning hours",
      "Private Yala safari jeep experience"
    ],
    included: [
      "Private 4x4 Safari Jeep",
      "Experienced Safari Driver/Guide",
      "Complimentary Local Hotel Pickup & Drop-off",
      "Bottled Water",
      "Assistance With Park Entrance Arrangements"
    ]
  },
  {
    slug: "evening",
    title: "Evening Safari",
    subtitle: "The Golden Hour Prowl",
    description: "Experience Yala during the softer evening light as temperatures begin to fall and wildlife activity changes across the park.",
    longDescription: "Our Evening Yala Safari runs from 2:30 PM to 6:00 PM, offering a 3.5-hour private jeep safari during the cooler afternoon and golden-hour period. Visitors may encounter elephants, Sri Lankan leopards, deer, birdlife and other species depending on natural wildlife activity. The evening light can also provide excellent conditions for wildlife and landscape photography.",
    image: "/images/yala-national-park/yala-national-park-sri-lanka-image8.jpg",
    heroImage: "/images/yala-national-park/yala-national-park-sri-lanka-image7.jpg",
    duration: "3.5 Hours",
    time: "2:30 PM – 6:00 PM",
    highlights: [
      "Golden-hour wildlife photography",
      "Possible leopard and elephant sightings",
      "Cooler afternoon conditions",
      "Private Yala safari jeep experience"
    ],
    included: [
      "Private 4x4 Safari Jeep",
      "Experienced Safari Driver/Guide",
      "Complimentary Local Hotel Pickup & Drop-off",
      "Bottled Water",
      "Assistance With Park Entrance Arrangements"
    ]
  },
  {
    slug: "tailor-made",
    title: "Tailor-Made Yala Safari",
    subtitle: "Your Safari, Your Way",
    description: "Create a personalized Yala safari around your travel plans, interests and preferred schedule, subject to park regulations, operating conditions and availability.",
    longDescription: "Our Tailor-Made Yala Safari is designed for travellers who want a more personalized experience. Tell us your preferred schedule, group size, pickup location and wildlife or photography interests, and we'll help shape a private Yala safari plan around your trip. Final arrangements remain subject to park regulations, operating conditions and availability.",
    image: "/images/yala-national-park/yala-national-park-sri-lanka-image5.jpg",
    heroImage: "/images/yala-national-park/yala-national-park-sri-lanka-image1.jpg",
    duration: "Customizable",
    time: "Flexible Schedule",
    highlights: [
      "Flexible safari planning",
      "Wildlife and photography interests",
      "Group-specific arrangements",
      "Pickup planning"
    ],
    included: [
      "Personalized Safari Planning",
      "Private 4x4 Safari Jeep",
      "Driver/Guide",
      "Flexible Pickup Arrangement",
      "Confirmed Inclusions Before Booking"
    ]
  }
];

export function getSafariBySlug(slug: string) {
  return safariPackages.find((s) => s.slug === slug);
}
