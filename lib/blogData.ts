export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  image: string;
  featured?: boolean;
  seoTitle?: string;
  seoDescription?: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "yala-national-park-safari-guide",
    title: "Yala National Park Safari Guide",
    slug: "/blog/yala-national-park-safari-guide",
    category: "SAFARI GUIDE",
    description: "Everything you need to know before planning your Yala safari.",
    image: "/images/blog/img-1.jpg",
    featured: true,
    seoTitle: "Yala National Park Safari Guide | Jeep Safari, Wildlife & Travel Tips",
    seoDescription:
      "Plan your Yala National Park safari with practical tips on jeep safaris, wildlife, morning and evening tours, park entry, what to bring, where to stay and booking.",
  },
  {
    id: "morning-vs-evening-yala-safari",
    title: "Morning vs Evening Yala Safari",
    slug: "/blog/morning-vs-evening-yala-safari",
    category: "SAFARI TIPS",
    description: "Compare both safari times and choose the experience that suits you best.",
    image: "/images/blog/img-2.jpg",
    seoTitle: "Morning vs Evening Yala Safari: Which Should You Choose?",
    seoDescription:
      "Compare morning and evening Yala safaris, including safari times, weather, photography, wildlife activity and travel planning, to choose the right option for your visit.",
  },
  {
    id: "best-time-to-visit-yala-national-park",
    title: "Best Time to Visit Yala National Park",
    slug: "/blog/best-time-to-visit-yala-national-park",
    category: "TRAVEL PLANNING",
    description: "A practical month-by-month guide for planning your visit.",
    image: "/images/blog/img-3.jpg",
    seoTitle: "Best Time to Visit Yala National Park: Month-by-Month Guide",
    seoDescription:
      "Discover the best time to visit Yala National Park with a month-by-month guide to weather, wildlife conditions, crowds, safari planning and seasonal travel tips.",
  },
  {
    id: "yala-safari-cost",
    title: "Yala Safari Cost: Jeep, Park Tickets & Fees Explained",
    slug: "/blog/yala-safari-cost",
    category: "SAFARI PLANNING",
    description: "Understand the main costs involved when planning a safari in Yala National Park.",
    image: "/images/yala-safari-page-image.jpg",
    seoTitle: "Yala Safari Cost: Jeep, Park Tickets & Fees Explained",
    seoDescription:
      "Understand Yala safari costs, including jeep charges, park entrance tickets, group size, safari duration, pickup costs and what to check before booking.",
  },
  {
    id: "yala-safari-from-ella",
    title: "Ella to Yala Safari: How to Plan Your Trip",
    slug: "/blog/yala-safari-from-ella",
    category: "TRAVEL GUIDE",
    description: "A practical guide for travellers planning a journey from Ella to Yala National Park.",
    image: "/images/new-images/ella.webp",
  },
];

export function getFeaturedPost() {
  return blogPosts.find((post) => post.featured) || blogPosts[0];
}
