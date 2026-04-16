export const siteConfig = {
  name: "Coffee Mob",
  title: "Coffee Mob | Neighborhood Coffee House & Roaster in Ditmas",
  description:
    "We are a neighborhood coffee house and in-house roaster in Ditmas, Brooklyn, serving serious espresso, house-roasted beans, and a room worth staying in.",
  url: "https://coffeemob.example",
  address: "1602 Newkirk Ave, Brooklyn",
  hours: "Hours coming soon",
  email: "hello@coffeemob.com",
  instagram: "https://instagram.com/coffeemob"
};

export const navigationItems = [
  { href: "/", label: "Home" },
  { href: "/beans", label: "Beans" },
  { href: "/cafe", label: "Cafe" },
  { href: "/visit", label: "Visit" },
  { href: "/about", label: "About" }
];

export const footerLinks = navigationItems;

export const visitInfo = [
  { title: "Address", body: "1602 Newkirk Ave, Brooklyn", icon: "MapPin" },
  { title: "Hours", body: "Hours coming soon", icon: "Clock3" },
  { title: "Seating", body: "Sit inside, take the sidewalk, or stay a while.", icon: "Coffee" },
  {
    title: "Coffee to take home",
    body: "Our whole bean bags are ready to leave with you.",
    icon: "ShoppingBag"
  }
];
