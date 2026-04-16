export type BeanProduct = {
  slug: string;
  name: string;
  notes: string;
  bestFor: string;
  price: string;
  roastLevel: string;
  size: string;
  imageLabel: string;
  descriptor: string;
};

export const featuredBeans: BeanProduct[] = [
  {
    slug: "house-espresso",
    name: "House Espresso",
    notes: "Chocolate, toasted nuts, brown sugar",
    bestFor: "Espresso, moka pot, drip",
    price: "$24",
    roastLevel: "Medium",
    size: "12 oz",
    imageLabel: "House espresso bag on shelf",
    descriptor: "Balanced, familiar, and dialed for the way we like espresso to taste."
  },
  {
    slug: "bright-morning",
    name: "Bright Morning",
    notes: "Citrus, stone fruit, tea-like finish",
    bestFor: "Pour-over, drip",
    price: "$26",
    roastLevel: "Light",
    size: "12 oz",
    imageLabel: "Light roast bag with cup nearby",
    descriptor: "A brighter roast for mornings when you want the cup to slow down."
  },
  {
    slug: "weekend-dark",
    name: "Weekend Dark",
    notes: "Cocoa, smoke, molasses",
    bestFor: "Drip, french press",
    price: "$24",
    roastLevel: "Dark",
    size: "12 oz",
    imageLabel: "Dark roast bag against walnut wood",
    descriptor: "Deep, sturdy, and a little old-school in the best way."
  }
];

export const allBeans: BeanProduct[] = [
  ...featuredBeans,
  {
    slug: "newkirk-filter",
    name: "Newkirk Filter",
    notes: "Red apple, honey, soft florals",
    bestFor: "Drip, Chemex",
    price: "$25",
    roastLevel: "Light-medium",
    size: "12 oz",
    imageLabel: "Filter roast bag with pour-over setup",
    descriptor: "A cleaner daily cup with lift and sweetness."
  },
  {
    slug: "ditmas-decaf",
    name: "Ditmas Decaf",
    notes: "Cacao nib, caramel, mellow citrus",
    bestFor: "Espresso, drip",
    price: "$25",
    roastLevel: "Medium",
    size: "12 oz",
    imageLabel: "Decaf coffee bag near ceramic mug",
    descriptor: "Decaf that still drinks like the real thing."
  },
  {
    slug: "blue-room-blend",
    name: "Blue Room Blend",
    notes: "Black cherry, dark cocoa, cedar",
    bestFor: "Espresso, cold brew",
    price: "$27",
    roastLevel: "Medium-dark",
    size: "12 oz",
    imageLabel: "Blend bag against blue wall",
    descriptor: "A moodier blend with extra structure and depth."
  }
];

export const brewGuide = [
  {
    title: "Espresso",
    body: "Look for House Espresso or Blue Room Blend if you want body, sweetness, and enough structure to hold milk."
  },
  {
    title: "Pour-over",
    body: "Bright Morning and Newkirk Filter are built for clarity, longer brews, and more detail in the cup."
  },
  {
    title: "Daily drip",
    body: "Weekend Dark and House Espresso are easy to live with all week and forgiving across home brewers."
  }
];

export const beanFaq = [
  {
    question: "Whole bean or ground?",
    answer:
      "For now the page is structured around whole bean bags. Ground coffee can be supported later when ecommerce is wired in."
  },
  {
    question: "How fresh are the beans?",
    answer:
      "We roast in house in Ditmas. Final roast-date handling can be added once inventory and fulfillment are connected."
  },
  {
    question: "Do you offer pickup?",
    answer:
      "Pickup can be added as a future commerce option. The current page is ready for that integration but does not process orders yet."
  },
  {
    question: "Is shipping coming soon?",
    answer:
      "Yes. The layout and product structure are built to support future shipping and product-detail flows."
  }
];
