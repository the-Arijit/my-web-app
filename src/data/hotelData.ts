export interface RoomTier {
  id: string;
  name: string;
  tier: string;
  badge?: string;
  area: string;
  bedType: string;
  directPrice: number;
  otaPrice: number;
  savings: number;
  description: string;
  features: string[];
  imageUrl: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: 'north-indian' | 'bengali' | 'chinese' | 'breakfast';
  categoryLabel: string;
  diet: 'VEG' | 'NON-VEG' | 'BESTSELLER';
  price: number;
  description: string;
  imageUrl: string;
}

export interface BanquetPlan {
  id: string;
  name: string;
  tier: string;
  pricePerPlate: number;
  type: 'Veg' | 'Non-Veg' | 'Grand Feast';
  highlights: string[];
}

export interface DistanceItem {
  id: string;
  landmark: string;
  category: string;
  distance: string;
  timeEstimate: string;
  notes: string;
  imageUrl: string;
}

export interface PolicyItem {
  id: string;
  category: string;
  title: string;
  details: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  role: string;
  rating: number;
  text: string;
  initials: string;
}

export interface HighlightResource {
  id: string;
  index: string;
  label: string;
  title: string;
  bullets: string[];
  ctaText: string;
  ctaTarget: string;
  imageUrl: string;
}

export const HOTEL_IMAGES = {
  // Original & New Hotel Mango Leaf Photographs
  exteriorBuilding: '/assets/aistudio/Hotel_Manco_Leaf_Under_Blue_Skies_6d44509c.png',
  restaurantDiningHall: '/assets/aistudio/unnamed__5__46deffb1.webp',
  deluxeRoomOriginal: '/assets/aistudio/unnamed__6__dfcfb004.webp',

  // New & Compatible Room & Culinary Photographs
  execRoom: '/assets/aistudio/images_7685b9cc.jpg',
  clubRoom: '/src/assets/images/club_room_indian_hotel_1797319586303.jpg',
  familySuite: '/assets/aistudio/images_1__b7d96bcd.jpg',
  bengaliThali: '/src/assets/images/bengali_thali_fish_kalia_1797319584397.jpg',
  indoChinese: '/src/assets/images/indo_chinese_noodles_chilli_1797319584927.jpg',
  northIndianFeast: '/src/assets/images/tandoori_naan_biryani_1797319586085.jpg',
  multiCuisine: '/src/assets/images/multi_cuisine_dining_1797318705126.jpg',
  banquetHall: '/src/assets/images/banquet_celebration_hall_1797318704943.jpg'
};

export const HOTEL_INFO = {
  name: 'Hotel Mango Leaf',
  wordmark: 'MANGO LEAF',
  tagline: '3-Star Hotel, Dining & Banquet in Rathbari, Malda',
  starRating: '3-Star Certified Hospitality',
  reviewScore: '3.8 / 5',
  reviewCount: '1,930+ Reviews',
  startingTariff: 1560,
  phonePrimary: '+91 97350 77735',
  phoneSecondary: '+91 98754 96778',
  phoneLandline: '03512 265 029',
  email: 'gmmangoleaf@gmail.com',
  whatsappNumber: '919735077735',
  banquetWhatsAppNumber: '919875496778',
  address: 'Ward Number 20 / 25, Uma Roy Sarani, Sarbamangala Pally, Rathbari, Malda, West Bengal 732101, India',
  landmark: 'Opposite Nabin Cinema Hall / Near NH 34 & 1.5 km from Malda Town Railway Station',
  diningHours: '7:00 AM – 10:30 PM',
  frontDeskHours: '24/7 Hours Active'
};

export const ROOM_TIERS: RoomTier[] = [
  {
    id: 'deluxe-ac',
    name: 'Deluxe A/C Room',
    tier: 'Deluxe Tier',
    badge: 'Popular Choice',
    area: '~160 Sq. Ft.',
    bedType: 'Queen Size Bed',
    directPrice: 1560,
    otaPrice: 1950,
    savings: 390,
    description: 'Ideal for solo travelers and couples seeking quality and affordability near Malda Town Station.',
    features: [
      'Queen Size Bed',
      'Split Air Conditioning',
      'Complimentary High-Speed Wi-Fi',
      'LED TV with DTH Channels',
      'Sanitized Attached Bath'
    ],
    imageUrl: HOTEL_IMAGES.deluxeRoomOriginal
  },
  {
    id: 'premium-exec',
    name: 'Premium Executive',
    tier: 'Executive Tier',
    badge: 'Business Recommended',
    area: '~196 Sq. Ft.',
    bedType: 'King Comfort Bed',
    directPrice: 1890,
    otaPrice: 2350,
    savings: 460,
    description: 'Generous layout with executive work desk, padded headboard, and refined aesthetic finishes.',
    features: [
      'King Comfort Bed',
      'Electric Kettle & Tea Kit',
      'Work Desk & Ergonomic Chair',
      'Geyser 24/7 Hot Water',
      'High-Speed Wi-Fi & LED TV'
    ],
    imageUrl: HOTEL_IMAGES.execRoom
  },
  {
    id: 'mango-leaf-club',
    name: 'Mango Leaf Club',
    tier: 'Signature Tier',
    badge: 'Free Breakfast',
    area: '~216 Sq. Ft.',
    bedType: 'Luxury Plush Bedding',
    directPrice: 2250,
    otaPrice: 2800,
    savings: 550,
    description: 'Our premium club room with upgraded toiletries, ambient mood lighting, and sofa seating.',
    features: [
      'Luxury Plush Bedding',
      'Private Seating Lounge Area',
      'Priority Room Service',
      'Free Breakfast Included',
      'Premium Toiletries & Tea Station'
    ],
    imageUrl: HOTEL_IMAGES.clubRoom
  },
  {
    id: 'royal-family-suite',
    name: 'Royal Family Suite',
    tier: 'Suite Tier',
    badge: 'Spacious Multi-Bed',
    area: 'Up to ~400 Sq. Ft.',
    bedType: 'Master Bed + Twin / Daybed',
    directPrice: 2990,
    otaPrice: 3750,
    savings: 760,
    description: 'Expansive multi-bed suite tailored for traveling families, destination guests, and small groups.',
    features: [
      'Accommodates 4+ Guests',
      'Master Bed + Twin / Daybed',
      'Premium Large Bathroom',
      'Free Reserved Car Parking',
      'Living Lounge & 24/7 In-Room Dining'
    ],
    imageUrl: HOTEL_IMAGES.familySuite
  }
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'item-1',
    name: 'Paneer Butter Masala',
    category: 'north-indian',
    categoryLabel: 'North Indian & Breads',
    diet: 'VEG',
    price: 240,
    description: 'Rich cashew tomato gravy infused with fresh malai paneer cubes and kasturi methi.',
    imageUrl: HOTEL_IMAGES.northIndianFeast
  },
  {
    id: 'item-2',
    name: 'Royal Butter Chicken',
    category: 'north-indian',
    categoryLabel: 'North Indian & Breads',
    diet: 'NON-VEG',
    price: 320,
    description: 'Clay oven roasted chicken steeped in a silky makhani gravy with aromatic spices.',
    imageUrl: HOTEL_IMAGES.multiCuisine
  },
  {
    id: 'item-3',
    name: 'Dal Makhani & Butter Naan Combo',
    category: 'north-indian',
    categoryLabel: 'North Indian & Breads',
    diet: 'VEG',
    price: 220,
    description: 'Slow-simmered black lentils finished with cream and served with 2 hot charred butter naans.',
    imageUrl: HOTEL_IMAGES.northIndianFeast
  },
  {
    id: 'item-4',
    name: 'Mutton Dum Biryani with Raita',
    category: 'north-indian',
    categoryLabel: 'North Indian & Breads',
    diet: 'NON-VEG',
    price: 360,
    description: 'Fragrant aged basmati rice layered with tender spiced mutton, saffron, and chilled cucumber raita.',
    imageUrl: HOTEL_IMAGES.northIndianFeast
  },
  {
    id: 'item-5',
    name: 'Traditional Fish Kalia (2 Pcs)',
    category: 'bengali',
    categoryLabel: 'Bengali Specialties',
    diet: 'NON-VEG',
    price: 260,
    description: 'Authentic Malda-style spicy onion-ginger Rui/Katla fish curry cooked in pure mustard oil.',
    imageUrl: HOTEL_IMAGES.bengaliThali
  },
  {
    id: 'item-6',
    name: 'Shorshe Pabda Mustard Curry',
    category: 'bengali',
    categoryLabel: 'Bengali Specialties',
    diet: 'NON-VEG',
    price: 340,
    description: 'Delicate river fish simmered in freshly ground yellow mustard paste, green chillies, and nigella seeds.',
    imageUrl: HOTEL_IMAGES.bengaliThali
  },
  {
    id: 'item-7',
    name: 'Bengali Kosha Mangsho',
    category: 'bengali',
    categoryLabel: 'Bengali Specialties',
    diet: 'NON-VEG',
    price: 380,
    description: 'Slow-braised Bengali mutton curry caramelized with whole garam masala, onions, and spiced potatoes.',
    imageUrl: HOTEL_IMAGES.multiCuisine
  },
  {
    id: 'item-8',
    name: 'Crispy Chilli Babycorn',
    category: 'chinese',
    categoryLabel: 'Indo-Chinese',
    diet: 'VEG',
    price: 210,
    description: 'Golden wok-tossed babycorn with fresh scallions, capsicum, and spicy garlic sauce.',
    imageUrl: HOTEL_IMAGES.indoChinese
  },
  {
    id: 'item-9',
    name: 'Special Chicken Hakka Noodles',
    category: 'chinese',
    categoryLabel: 'Indo-Chinese',
    diet: 'NON-VEG',
    price: 190,
    description: 'Stir-fried long noodles tossed with egg, shredded chicken, bell peppers, and soy glaze.',
    imageUrl: HOTEL_IMAGES.indoChinese
  },
  {
    id: 'item-10',
    name: 'Chilli Paneer (Dry / Gravy)',
    category: 'chinese',
    categoryLabel: 'Indo-Chinese',
    diet: 'VEG',
    price: 230,
    description: 'Crisp cottage cheese cubes wok-seared with diced onions, bell peppers, and house chilli-garlic glaze.',
    imageUrl: HOTEL_IMAGES.indoChinese
  },
  {
    id: 'item-11',
    name: 'Grand Executive Lunch Thali',
    category: 'breakfast',
    categoryLabel: 'Breakfast & Thalis',
    diet: 'BESTSELLER',
    price: 280,
    description: 'Basmati rice, 2 rotis, yellow dal, aloo bhaja, seasonal sabji, paneer/chicken, chutney & sweet.',
    imageUrl: HOTEL_IMAGES.bengaliThali
  },
  {
    id: 'item-12',
    name: 'Morning Luchi, Alur Dum & Tea Platter',
    category: 'breakfast',
    categoryLabel: 'Breakfast & Thalis',
    diet: 'VEG',
    price: 140,
    description: 'Four crisp puffed luchis paired with slow-spiced Bengali alur dum, rasgulla, and Assam masala tea.',
    imageUrl: HOTEL_IMAGES.multiCuisine
  },
  {
    id: 'item-13',
    name: 'Shahi Malai Kofta Curry',
    category: 'north-indian',
    categoryLabel: 'North Indian & Breads',
    diet: 'VEG',
    price: 250,
    description: 'Melt-in-mouth cottage cheese and dry fruit dumplings smothered in a rich, velvety cashew gravy.',
    imageUrl: HOTEL_IMAGES.northIndianFeast
  },
  {
    id: 'item-14',
    name: 'Tandoori Chicken Platter',
    category: 'north-indian',
    categoryLabel: 'North Indian & Breads',
    diet: 'NON-VEG',
    price: 390,
    description: 'Smoky charcoal-grilled chicken quarters marinated in hung curd, Kashmiri chilli, and tandoori spices.',
    imageUrl: HOTEL_IMAGES.multiCuisine
  },
  {
    id: 'item-15',
    name: 'Kolkata Style Bhetki Fish Fry',
    category: 'bengali',
    categoryLabel: 'Bengali Specialties',
    diet: 'NON-VEG',
    price: 220,
    description: 'Bhetki fish fillet marinated in fresh coriander-mint paste, crumb-coated and golden-fried.',
    imageUrl: HOTEL_IMAGES.bengaliThali
  },
  {
    id: 'item-16',
    name: 'Veg Fried Rice & Manchurian',
    category: 'chinese',
    categoryLabel: 'Indo-Chinese',
    diet: 'VEG',
    price: 200,
    description: 'Wok-tossed aromatic fried rice served alongside vegetable manchurian balls in savory garlic sauce.',
    imageUrl: HOTEL_IMAGES.indoChinese
  }
];

export const BANQUET_PLANS: BanquetPlan[] = [
  {
    id: 'plan-veg',
    name: 'Standard Veg Buffet',
    tier: 'Budget Friendly',
    pricePerPlate: 450,
    type: 'Veg',
    highlights: ['Welcome Drink', '2 Starters', '2 Paneer/Veg Gravies', 'Dal Makhani & Pulao', 'Assorted Breads', 'Gulab Jamun']
  },
  {
    id: 'plan-nonveg',
    name: 'Deluxe Non-Veg Buffet',
    tier: 'Most Popular',
    pricePerPlate: 650,
    type: 'Non-Veg',
    highlights: ['Welcome Mocktail', 'Chicken & Paneer Starters', 'Mutton / Chicken Kalia', 'Fish Curry / Tandoori', 'Basmati Pulao & Roti', '2 Desserts']
  },
  {
    id: 'plan-royal',
    name: 'Royal Grand Feast',
    tier: 'Premium Celebration',
    pricePerPlate: 850,
    type: 'Grand Feast',
    highlights: ['Live Chaat Counter', '4 Multi-cuisine Starters', 'Biryani with Chicken Chaap', 'Mutton Rogan Josh', 'Kolkata Bhetki Fish', 'Ice Cream & Sweets']
  }
];

export const DISTANCE_DATA: DistanceItem[] = [
  {
    id: 'dist-railway',
    landmark: 'Malda Town Railway Station',
    category: 'Transport Hub',
    distance: '~1.5 km',
    timeEstimate: '5 mins by auto/cab',
    notes: 'Direct quick connection via Uma Roy Sarani to the main railway junction.',
    imageUrl: HOTEL_IMAGES.exteriorBuilding
  },
  {
    id: 'dist-nh34',
    landmark: 'NH 34 Highway & 420 More',
    category: 'Arterial Highway',
    distance: '~200 meters',
    timeEstimate: '1 min walk',
    notes: 'Effortless access for highway road travelers and inter-district arrivals.',
    imageUrl: HOTEL_IMAGES.restaurantDiningHall
  },
  {
    id: 'dist-gour',
    landmark: 'Historic Gour (Ruins)',
    category: 'Heritage Site',
    distance: '~14 km',
    timeEstimate: '25–30 mins by car',
    notes: 'Explore the medieval capital of Bengal, Dakhil Darwaza & Baroduari Mosque.',
    imageUrl: HOTEL_IMAGES.deluxeRoomOriginal
  },
  {
    id: 'dist-adina',
    landmark: 'Adina Mosque & Forest Reserve',
    category: 'Heritage & Tourism',
    distance: '~18 km',
    timeEstimate: '35 mins by car',
    notes: 'Famous 14th-century architectural marvel and eco-park in Pandua.',
    imageUrl: HOTEL_IMAGES.clubRoom
  }
];

export const POLICY_DATA: PolicyItem[] = [
  {
    id: 'pol-checkin',
    category: 'Timing',
    title: 'Check-In / Out Timings',
    details: 'Standard Check-In: 12:00 PM – 2:00 PM. Check-Out: 12:00 PM. Priority complimentary early check-in for direct bookers subject to availability.'
  },
  {
    id: 'pol-id',
    category: 'Security',
    title: 'Valid Government ID Required',
    details: 'Aadhaar Card, Passport, or Driving License mandatory for all adult guests during physical check-in at reception.'
  },
  {
    id: 'pol-payment',
    category: 'Billing',
    title: 'Flexible Payment Modes',
    details: 'All major UPI apps (GPay, PhonePe, Paytm), Visa/Mastercard/RuPay Cards, Net Banking & Cash accepted at front desk.'
  },
  {
    id: 'pol-kids',
    category: 'Family',
    title: 'Children & Family Policy',
    details: 'Children under 5 years stay free sharing existing parent bedding. Extra folding mattress available upon request.'
  }
];

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Sourav Ganguly',
    role: 'Business Traveler · Google Review',
    rating: 5,
    text: 'Stayed for 2 nights for a business meeting in Malda. The location in Rathbari is super convenient, just 5 minutes from Malda Town Station. The food in their restaurant was delicious, especially the fish and Chinese noodles.',
    initials: 'SG'
  },
  {
    id: 'rev-2',
    author: 'Priyanka Das',
    role: 'Event Host · Local Resident',
    rating: 5,
    text: 'We hosted our daughter’s first rice ceremony (Annaprashan) in their mini-banquet hall. The staff managed the buffet effortlessly. The chicken dishes and paneer starter were praised by all guests.',
    initials: 'PD'
  },
  {
    id: 'rev-3',
    author: 'Rohan Mukherjee',
    role: 'Direct WhatsApp Guest',
    rating: 4.5,
    text: 'Booked directly on their WhatsApp and got a better rate than MakeMyTrip with complimentary breakfast. Clean A/C rooms, polite front desk staff, and prompt room service at midnight.',
    initials: 'RM'
  }
];

export const HIGHLIGHT_RESOURCES: HighlightResource[] = [
  {
    id: 'res-dining',
    index: '01',
    label: 'Multi-Cuisine Restaurant',
    title: 'Authentic Bengali, North Indian & Wok Dining',
    bullets: [
      'Open daily 7:00 AM – 10:30 PM (~₹1,000 for two)',
      'Traditional Fish Kalia, Tandoori Kebabs & Executive Thalis',
      '24/7 In-Room Dining & Quick Takeaway Parcel Desk'
    ],
    ctaText: 'View Food Menu',
    ctaTarget: '#dining',
    imageUrl: HOTEL_IMAGES.restaurantDiningHall
  },
  {
    id: 'res-banquet',
    index: '02',
    label: 'A/C Mini-Banquet Hall',
    title: 'Exceptionally Elegant Celebration & Meeting Spaces',
    bullets: [
      'Accommodates 30 to 150+ guests (Theater, Cluster & U-shape)',
      'Full PA Audio System, Cordless Mics & Ambient Lighting',
      'Custom Veg & Non-Veg Buffets starting ₹450/plate'
    ],
    ctaText: 'Estimate Event Cost',
    ctaTarget: '#banquet',
    imageUrl: HOTEL_IMAGES.restaurantDiningHall
  },
  {
    id: 'res-rooms',
    index: '03',
    label: 'Modern A/C Rooms & Suites',
    title: 'Restful Comfort Tailored for Business & Families',
    bullets: [
      '4 distinct categories from Deluxe A/C to 400 sq. ft. Suites',
      'Split Air Conditioning, Orthopedic Mattresses & DTH LED TV',
      'Save 15%–20% direct vs OTA platforms + Free Breakfast on Club'
    ],
    ctaText: 'Compare Room Tariffs',
    ctaTarget: '#rooms',
    imageUrl: HOTEL_IMAGES.deluxeRoomOriginal
  },
  {
    id: 'res-amenities',
    index: '04',
    label: 'Power & High-Speed Wi-Fi',
    title: 'Seamless Infrastructure & 24/7 Concierge',
    bullets: [
      'High-speed Fiber Wi-Fi across all rooms and banquet areas',
      'Full Generator Power Backup & Elevator Access',
      'Reserved On-Site Car Parking & 24/7 Reception Support'
    ],
    ctaText: 'View House Rules',
    ctaTarget: '#data-tables',
    imageUrl: HOTEL_IMAGES.execRoom
  },
  {
    id: 'res-location',
    index: '05',
    label: 'Prime Rathbari Access',
    title: 'Connected to Malda Town Station & NH 34',
    bullets: [
      'Just 1.5 km (5 mins) from Malda Town Railway Junction',
      '200 meters from NH 34 Highway & 420 More',
      'Opposite Nabin Cinema Hall, Sarbamangala Pally'
    ],
    ctaText: 'View Distance Matrix',
    ctaTarget: '#location',
    imageUrl: HOTEL_IMAGES.exteriorBuilding
  }
];
