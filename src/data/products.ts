import type { CategoryInfo, Product } from '@/types/product';

const WHATSAPP_NUMBER = '919999999999';

export const categoryList: CategoryInfo[] = [
  {
    name: 'Night lamps',
    blurb: 'Soft glows for sweet dreams',
    image:
      'https://images.pexels.com/photos/4101864/pexels-photo-4101864.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Return gifts',
    blurb: 'Little thank-yous, ready to give',
    image:
      'https://images.pexels.com/photos/4918022/pexels-photo-4918022.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Custom fridge magnet',
    blurb: 'Your memories, on display',
    image:
      'https://images.pexels.com/photos/17951094/pexels-photo-17951094.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Tiffins and bottles',
    blurb: 'Everyday carry, made joyful',
    image:
      'https://images.pexels.com/photos/35916884/pexels-photo-35916884.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Festive specials',
    blurb: 'Seasons, celebrated brightly',
    image:
      'https://images.pexels.com/photos/36652869/pexels-photo-36652869.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Stationery',
    blurb: 'Pretty tools for big ideas',
    image:
      'https://images.pexels.com/photos/5712485/pexels-photo-5712485.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Kids corner',
    blurb: 'Little joys for little people',
    image:
      'https://images.pexels.com/photos/38727877/pexels-photo-38727877.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export const products: Product[] = [
  // Night lamps
  {
    id: '3d-moon-crystal-ball-led',
    name: '3D Moon Crystal Ball LED Night Lamp',
    category: 'Night lamps',
    description:
      'A crystal-clear sphere with an etched 3D moon that throws a dreamy glow across bedside tables and study desks.',
    price: 349,
    image:
      'https://images.pexels.com/photos/4101864/pexels-photo-4101864.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    badge: 'Bestseller',
  },
  {
    id: 'panda-touch-night-light',
    name: 'Cute Silicone Panda Touch Night Light',
    category: 'Night lamps',
    description:
      'A squishy, tap-to-glow panda made of soft food-grade silicone — a gentle bedside companion for little hands.',
    price: 449,
    image:
      'https://images.pexels.com/photos/754195/pexels-photo-754195.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'wooden-base-galaxy-lamp',
    name: 'Warm Wooden Base Galaxy Lamp',
    category: 'Night lamps',
    description:
      'A warm-toned lamp on a natural wooden base that brings cosy, galaxy-evening calm to any corner of the room.',
    price: 399,
    image:
      'https://images.pexels.com/photos/32688531/pexels-photo-32688531.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    badge: 'New',
  },
  // Return gifts
  {
    id: 'mini-jute-hamper-bag-set-of-10',
    name: 'Mini Jute Gift Hamper Bag (Set of 10)',
    category: 'Return gifts',
    description:
      'Ten eco-friendly mini jute bags with drawstring ties — perfect for filling with sweets, favours, and small surprises.',
    price: 499,
    image:
      'https://images.pexels.com/photos/4918022/pexels-photo-4918022.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'customized-name-keychain-badge-pack',
    name: 'Customized Name Keychain & Badge Pack',
    category: 'Return gifts',
    description:
      'Personalised name keychains and matching badges, made to order for birthdays, school farewells, and party bags.',
    price: 299,
    image:
      'https://images.pexels.com/photos/1194036/pexels-photo-1194036.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'mini-metal-diya-tealight-set',
    name: 'Decorative Mini Metal Diya & Tealight Set',
    category: 'Return gifts',
    description:
      'A set of polish-finished mini diyas with tealights — a traditional, ready-to-glow favour for guests of every age.',
    price: 349,
    image:
      'https://images.pexels.com/photos/10182772/pexels-photo-10182772.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  // Custom fridge magnet
  {
    id: 'personalized-photo-acrylic-magnet',
    name: 'Personalized Photo Acrylic Fridge Magnet',
    category: 'Custom fridge magnet',
    description:
      'Your favourite photo printed on a glossy acrylic magnet — a daily smile every time someone reaches for the fridge.',
    price: 199,
    image:
      'https://images.pexels.com/photos/8015524/pexels-photo-8015524.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    badge: 'Bestseller',
  },
  {
    id: 'custom-quote-wooden-magnet',
    name: 'Custom Quote & Name Wooden Magnet',
    category: 'Custom fridge magnet',
    description:
      'A neatly engraved wooden magnet carrying your chosen quote and name — warm, personal, and made to last.',
    price: 179,
    image:
      'https://images.pexels.com/photos/30396858/pexels-photo-30396858.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'family-polaroid-magnet-set-of-4',
    name: 'Family Polaroid Style Magnet Set (Set of 4)',
    category: 'Custom fridge magnet',
    description:
      'Four polaroid-style photo magnets from your own pictures — a little family gallery for the kitchen door.',
    price: 399,
    image:
      'https://images.pexels.com/photos/17951094/pexels-photo-17951094.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  // Tiffins and bottles
  {
    id: 'insulated-steel-kids-lunch-box',
    name: 'Insulated Stainless Steel Kids Lunch Box',
    category: 'Tiffins and bottles',
    description:
      'A double-walled steel lunch box that keeps rotis and rice warm till lunch break, with a child-friendly clasp lid.',
    price: 499,
    image:
      'https://images.pexels.com/photos/5905690/pexels-photo-5905690.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    badge: 'Everyday pick',
  },
  {
    id: 'pastel-leak-proof-sipper-750ml',
    name: 'Pastel Leak-Proof Sipper Water Bottle (750ml)',
    category: 'Tiffins and bottles',
    description:
      'A soft pastel sipper with a secure flip cap that never leaks — sized for school bags, gym totes, and desk sides.',
    price: 329,
    image:
      'https://images.pexels.com/photos/36717700/pexels-photo-36717700.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: '3-compartment-bento-tiffin',
    name: '3-Compartment Bento Tiffin with Spoon',
    category: 'Tiffins and bottles',
    description:
      'A tidy three-section bento with a built-in spoon holder — dal, sabzi, and rice stay exactly where they should.',
    price: 449,
    image:
      'https://images.pexels.com/photos/35916884/pexels-photo-35916884.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  // Festive specials
  {
    id: 'handcrafted-floral-toran',
    name: 'Handcrafted Floral Toran & Door Hanging',
    category: 'Festive specials',
    description:
      'A hand-strung floral toran that welcomes guests with festive colour above doorways and pooja rooms.',
    price: 399,
    image:
      'https://images.pexels.com/photos/36652869/pexels-photo-36652869.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    badge: 'Festive pick',
  },
  {
    id: 'festive-gift-box-scented-candles',
    name: 'Festive Gift Box Hamper with Scented Candles',
    category: 'Festive specials',
    description:
      'A ready-to-gift box of scented candles in warm festive fragrances — thoughtful for hosts, teachers, and family.',
    price: 599,
    image:
      'https://images.pexels.com/photos/10924502/pexels-photo-10924502.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    badge: 'Bestseller',
  },
  {
    id: 'designer-pearl-beads-rakhi-combo',
    name: 'Designer Pearl & Beads Rakhi Combo Set',
    category: 'Festive specials',
    description:
      'A combo of pearl-and-bead designer rakhis with roli-chawal, packed pretty for Raksha Bandhan day.',
    price: 249,
    image:
      'https://images.pexels.com/photos/13182150/pexels-photo-13182150.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  // Stationery
  {
    id: 'pastel-journal-pen-gift-set',
    name: 'Pastel Aesthetic Journal & Pen Gift Set',
    category: 'Stationery',
    description:
      'A soft-pastel journal paired with a matching pen — a lovely little set for diaries, doodles, and daily plans.',
    price: 299,
    image:
      'https://images.pexels.com/photos/5712485/pexels-photo-5712485.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: '6-in-1-kawaii-highlighter-pack',
    name: '6-in-1 Multicolor Kawaii Highlighter Pack',
    category: 'Stationery',
    description:
      'Six cute pastel highlighters in one pack — gentle shades that make notes, planners, and margins happy.',
    price: 149,
    image:
      'https://images.pexels.com/photos/6192514/pexels-photo-6192514.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'hardcover-spiral-planner-sticky-notes',
    name: 'Hardcover Spiral Planner & Sticky Notes Kit',
    category: 'Stationery',
    description:
      'A sturdy spiral planner with a sticky-notes kit — everything needed to turn big plans into checked-off lists.',
    price: 249,
    image:
      'https://images.pexels.com/photos/8386681/pexels-photo-8386681.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    badge: 'New',
  },
  // Kids corner
  {
    id: '3d-unicorn-hardtop-pencil-pouch',
    name: '3D Unicorn Hardtop Pencil Pouch',
    category: 'Kids corner',
    description:
      'A hardtop unicorn pouch with a 3D design that keeps crayons and pencils safe from bumps and squishes.',
    price: 279,
    image:
      'https://images.pexels.com/photos/37187501/pexels-photo-37187501.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'diy-magic-water-coloring-book',
    name: 'DIY Magic Water Coloring Book & Pen Set',
    category: 'Kids corner',
    description:
      'Just add water — colours appear, then fade for endless repainting. Mess-free magic for car rides and quiet time.',
    price: 199,
    image:
      'https://images.pexels.com/photos/18447036/pexels-photo-18447036.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'cartoon-character-mini-backpack',
    name: 'Cartoon Character Mini Backpack',
    category: 'Kids corner',
    description:
      'A bright, character-style mini backpack sized for little shoulders — snacks, toys, and treasures all fit inside.',
    price: 549,
    image:
      'https://images.pexels.com/photos/38727877/pexels-photo-38727877.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export const featuredProducts = products.filter((product) =>
  ['Bestseller', 'Festive pick'].includes(product.badge ?? '')
);

export function whatsappOrderUrl(product: Pick<Product, 'name' | 'price'>, whatsappNumber = WHATSAPP_NUMBER) {
  const message = `Hi Happiness Store! I'd like to order: ${product.name} — ₹${product.price}. Please share the details.`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function whatsappGeneralUrl(whatsappNumber = WHATSAPP_NUMBER) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hi Happiness Store! I have a question about your products.'
  )}`;
}
