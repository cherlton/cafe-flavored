// Booking system configuration for Flavored Café
// Address: Birch Acres, Tembisa, Johannesburg
// WhatsApp: +27652421927

export const WHATSAPP_NUMBER = '27652421927';

export const CAFE_INFO = {
  name: 'Flavored',
  tagline: 'Wake up to something special.',
  address: 'Birch Acres, Tembisa, Johannesburg, South Africa',
  phone: '+27 65 242 1927',
  phoneRaw: '+27652421927',
  email: 'cherltonmhangwana@gmail.com',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14333.927890766744!2d28.2071!3d-26.0049!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e9577f7b1c8e8b1%3A0x5f8c4f5b5c8c8b0!2sBirch%20Acres%2C%20Tembisa!5e0!3m2!1sen!2sza!4v1700000000000!5m2!1sen!2sza',
};

export interface OperatingHours {
  open: string;  // HH:MM 24hr
  close: string; // HH:MM 24hr
  closed: boolean;
}

// 0 = Sunday, 1 = Monday ... 6 = Saturday
export const OPERATING_HOURS: Record<number, OperatingHours> = {
  0: { open: '08:00', close: '19:00', closed: false }, // Sunday
  1: { open: '07:00', close: '18:00', closed: false }, // Monday
  2: { open: '07:00', close: '18:00', closed: false }, // Tuesday
  3: { open: '07:00', close: '18:00', closed: false }, // Wednesday
  4: { open: '07:00', close: '18:00', closed: false }, // Thursday
  5: { open: '07:00', close: '18:00', closed: false }, // Friday
  6: { open: '08:00', close: '19:00', closed: false }, // Saturday
};

export const SLOT_DURATION_MINUTES = 30;

export interface BookingService {
  id: string;
  name: string;
  description: string;
  duration: string;
}

export const SERVICES: BookingService[] = [
  {
    id: 'table-reservation',
    name: 'Table Reservation',
    description: 'Reserve a table for you and your guests to enjoy our café atmosphere.',
    duration: '1–2 hours',
  },
  {
    id: 'coffee-tasting',
    name: 'Coffee Tasting Experience',
    description: 'A guided tasting of our single-origin roasts with our head barista.',
    duration: '45 minutes',
  },
  {
    id: 'private-event',
    name: 'Private Event',
    description: 'Host a birthday, meeting, or celebration in our private lounge area.',
    duration: '2–4 hours',
  },
];

/**
 * Generate time slots for a given day-of-week
 */
export function generateTimeSlots(dayOfWeek: number): string[] {
  const hours = OPERATING_HOURS[dayOfWeek];
  if (!hours || hours.closed) return [];

  const slots: string[] = [];
  const [openH, openM] = hours.open.split(':').map(Number);
  const [closeH, closeM] = hours.close.split(':').map(Number);

  let currentMinutes = openH * 60 + openM;
  const endMinutes = closeH * 60 + closeM;

  // Last slot should be at least SLOT_DURATION_MINUTES before closing
  while (currentMinutes + SLOT_DURATION_MINUTES <= endMinutes) {
    const h = Math.floor(currentMinutes / 60);
    const m = currentMinutes % 60;
    slots.push(`${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`);
    currentMinutes += SLOT_DURATION_MINUTES;
  }

  return slots;
}

/**
 * Format time from 24hr to 12hr display
 */
export function formatTime(time24: string): string {
  if (!time24 || !time24.includes(':')) {
    return time24 || '';
  }
  const parts = time24.split(':');
  const h = Number(parts[0]);
  const m = Number(parts[1]);
  if (isNaN(h) || isNaN(m)) {
    return time24;
  }
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 || 12;
  return `${hour12}:${m.toString().padStart(2, '0')} ${ampm}`;
}

/**
 * Generate pre-filled WhatsApp deep link
 */
export function generateWhatsAppLink(
  service: string,
  date: string,
  time: string,
  name?: string
): string {
  const message = `Hello, I would like to book a ${service} on ${date} at ${time}.${name ? ` My name is ${name}.` : ''}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Gallery images using Unsplash (free, high-quality)
 */
export const GALLERY_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80',
    alt: 'Cozy café interior with warm ambient lighting and wooden furniture',
    category: 'Interior',
  },
  {
    src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
    alt: 'Two lattes with beautiful rosetta latte art on marble table',
    category: 'Drinks',
  },
  {
    src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80',
    alt: 'Single cappuccino in white ceramic cup with heart latte art',
    category: 'Drinks',
  },
  {
    src: 'https://images.unsplash.com/photo-1559305616-3f99cd43e353?w=800&q=80',
    alt: 'Assorted pastries and croissants on rustic wooden board',
    category: 'Food',
  },
  {
    src: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80',
    alt: 'Fresh coffee beans in burlap sack with wooden scoop',
    category: 'Drinks',
  },
  {
    src: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800&q=80',
    alt: 'Café storefront with outdoor seating and hanging plants',
    category: 'Interior',
  },
  {
    src: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=800&q=80',
    alt: 'Barista carefully pouring steamed milk to create latte art',
    category: 'Events',
  },
  {
    src: 'https://images.unsplash.com/photo-1514066558159-fc8c737ef259?w=800&q=80',
    alt: 'Espresso shot being pulled from professional machine',
    category: 'Drinks',
  },
  {
    src: 'https://images.unsplash.com/photo-1464979681340-bdd28a61699e?w=800&q=80',
    alt: 'Friends enjoying coffee and conversation at outdoor café table',
    category: 'Events',
  },
  {
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    alt: 'Modern café interior with industrial pendant lights and bar seating',
    category: 'Interior',
  },
  {
    src: 'https://images.unsplash.com/photo-1486427944544-d2c246c4df14?w=800&q=80',
    alt: 'Chocolate cake slice with berries and coffee on wooden table',
    category: 'Food',
  },
  {
    src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80',
    alt: 'Freshly baked muffins cooling on wire rack in café kitchen',
    category: 'Food',
  },
];

/**
 * Menu items data
 */
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
  image: string;
}

export const MENU_ITEMS: MenuItem[] = [
  // Hot Coffee
  {
    id: 'americano',
    name: 'Americano',
    description: '100% natural Arabica or Robusta espresso diluted with hot water for a clean, bold flavour.',
    price: 'R35',
    category: 'Hot Coffee',
    image: '/americano-cup.png',
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    description: 'Equal parts espresso, steamed milk, and velvety foam topped with a dusting of cocoa.',
    price: 'R40',
    category: 'Hot Coffee',
    image: '/cappuccino-cup.png',
  },
  {
    id: 'latte',
    name: 'Caffè Latte',
    description: 'Smooth espresso gently layered with creamy steamed milk and finished with delicate latte art.',
    price: 'R42',
    category: 'Hot Coffee',
    image: '/coffee-hero.png',
  },
  {
    id: 'flat-white',
    name: 'Flat White',
    description: 'Double-shot espresso with micro-foamed milk for a rich, creamy coffee-forward drink.',
    price: 'R42',
    category: 'Hot Coffee',
    image: '/cappuccino-cup.png',
  },
  {
    id: 'mocha',
    name: 'Mocha',
    description: 'Rich espresso blended with premium chocolate and steamed milk, topped with whipped cream.',
    price: 'R48',
    category: 'Hot Coffee',
    image: '/coffee-hero.png',
  },
  // Cold Brews
  {
    id: 'iced-americano',
    name: 'Iced Americano',
    description: 'Double espresso poured over ice and cold water — crisp, clean, and refreshing.',
    price: 'R38',
    category: 'Cold Brews',
    image: '/americano-cup.png',
  },
  {
    id: 'iced-latte',
    name: 'Iced Latte',
    description: 'Chilled espresso and cold milk over ice, perfect for warm Johannesburg afternoons.',
    price: 'R45',
    category: 'Cold Brews',
    image: '/cappuccino-cup.png',
  },
  {
    id: 'cold-brew',
    name: 'Cold Brew',
    description: 'Slow-steeped for 18 hours producing a smooth, naturally sweet coffee concentrate.',
    price: 'R45',
    category: 'Cold Brews',
    image: '/americano-cup.png',
  },
  // Specialty
  {
    id: 'affogato',
    name: 'Affogato',
    description: 'A scoop of creamy vanilla gelato drowned in a freshly pulled double espresso.',
    price: 'R52',
    category: 'Specialty',
    image: '/coffee-hero.png',
  },
  {
    id: 'chai-latte',
    name: 'Chai Latte',
    description: 'Aromatic spiced chai infused with cinnamon, cardamom, and ginger, with steamed milk.',
    price: 'R40',
    category: 'Specialty',
    image: '/cappuccino-cup.png',
  },
  {
    id: 'matcha-latte',
    name: 'Matcha Latte',
    description: 'Ceremonial-grade Japanese matcha whisked with steamed milk for a vibrant, earthy drink.',
    price: 'R48',
    category: 'Specialty',
    image: '/coffee-hero.png',
  },
  // Pastries
  {
    id: 'croissant',
    name: 'Butter Croissant',
    description: 'Flaky, golden French-style croissant baked fresh every morning.',
    price: 'R28',
    category: 'Pastries & Bakes',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=400&q=80',
  },
  {
    id: 'banana-bread',
    name: 'Banana Bread',
    description: 'Moist, homemade banana bread with walnuts — a café favourite since day one.',
    price: 'R32',
    category: 'Pastries & Bakes',
    image: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=400&q=80',
  },
  {
    id: 'chocolate-muffin',
    name: 'Chocolate Muffin',
    description: 'Double-chocolate muffin with a gooey centre, made with Belgian cocoa.',
    price: 'R30',
    category: 'Pastries & Bakes',
    image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400&q=80',
  },
  {
    id: 'scone',
    name: 'Classic Scone',
    description: 'Light, buttery scone served with jam and cream — perfect with your coffee.',
    price: 'R25',
    category: 'Pastries & Bakes',
    image: 'https://images.unsplash.com/photo-1558303529-8e4e6be8a1ce?w=400&q=80',
  },
];

export const MENU_CATEGORIES = ['All', 'Hot Coffee', 'Cold Brews', 'Specialty', 'Pastries & Bakes'];
