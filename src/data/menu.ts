export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "starters" | "mains" | "desserts" | "drinks";
  featured?: boolean;
};

export const menuItems: MenuItem[] = [
  {
    id: "1",
    name: "Seared Scallops",
    description: "Cauliflower purée, brown butter, capers, micro herbs",
    price: 18,
    category: "starters",
    featured: true,
  },
  {
    id: "2",
    name: "Burrata & Heirloom Tomato",
    description: "Aged balsamic, basil oil, sourdough crostini",
    price: 16,
    category: "starters",
    featured: true,
  },
  {
    id: "3",
    name: "French Onion Soup",
    description: "Gruyère crouton, thyme, slow-caramelized onions",
    price: 14,
    category: "starters",
  },
  {
    id: "4",
    name: "Duck Confit",
    description: "Cherry gastrique, roasted fingerlings, haricots verts",
    price: 38,
    category: "mains",
    featured: true,
  },
  {
    id: "5",
    name: "Pan-Roasted Sea Bass",
    description: "Saffron beurre blanc, fennel, citrus gremolata",
    price: 42,
    category: "mains",
    featured: true,
  },
  {
    id: "6",
    name: "Wagyu Beef Tenderloin",
    description: "Truffle pomme purée, red wine jus, seasonal vegetables",
    price: 58,
    category: "mains",
  },
  {
    id: "7",
    name: "Wild Mushroom Risotto",
    description: "Porcini, parmesan reggiano, aged balsamic",
    price: 32,
    category: "mains",
  },
  {
    id: "8",
    name: "Crème Brûlée",
    description: "Madagascar vanilla, caramelized sugar crust",
    price: 12,
    category: "desserts",
    featured: true,
  },
  {
    id: "9",
    name: "Dark Chocolate Fondant",
    description: "Salted caramel center, raspberry coulis, gold leaf",
    price: 14,
    category: "desserts",
  },
  {
    id: "10",
    name: "Tarte Tatin",
    description: "Caramelized apple, crème fraîche, calvados glaze",
    price: 13,
    category: "desserts",
  },
  {
    id: "11",
    name: "Signature Old Fashioned",
    description: "Bourbon, demerara, angostura, orange peel",
    price: 16,
    category: "drinks",
  },
  {
    id: "12",
    name: "Sommelier's Selection",
    description: "Rotating wine pairing by the glass",
    price: 22,
    category: "drinks",
  },
];

export const timeSlots = [
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
];
