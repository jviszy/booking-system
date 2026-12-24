export const SERVICES = [
  {
    id: 'haircut',
    name: 'The Classic',
    description: 'Precision scissor cut with hot towel finish',
    duration: '45 min',
    price: '₦45,000',
    icon: 'fa-scissors',
    image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=600&h=400&fit=crop',
    tag: 'Most Popular'
  },
  {
    id: 'beard',
    name: 'The Royal Beard',
    description: 'Straight razor sculpting with beard oil treatment',
    duration: '30 min',
    price: '₦35,000',
    icon: 'fa-user-tie',
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&h=400&fit=crop',
    tag: null
  },
  {
    id: 'combo',
    name: 'The Full Gentleman',
    description: 'Haircut, beard trim, hot towel & shoulder massage',
    duration: '75 min',
    price: '₦75,000',
    icon: 'fa-crown',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&h=400&fit=crop',
    tag: 'Best Value'
  },
  {
    id: 'shave',
    name: 'The Straight Razor',
    description: 'Traditional hot towel shave with premium creams',
    duration: '45 min',
    price: '₦55,000',
    icon: 'fa-fire',
    image: 'https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?w=600&h=400&fit=crop',
    tag: 'Signature'
  },
  {
    id: 'facial',
    name: 'The Executive',
    description: 'Deep cleansing facial with charcoal mask',
    duration: '35 min',
    price: '₦40,000',
    icon: 'fa-spa',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=400&fit=crop',
    tag: null
  },
  {
    id: 'kids',
    name: 'The Young Sir',
    description: 'Gentle cut for gentlemen under 12',
    duration: '30 min',
    price: '₦30,000',
    icon: 'fa-child',
    image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=600&h=400&fit=crop',
    tag: null
  }
];

export const TIME_SLOTS = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
  '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM', '6:00 PM'
];

export const BARBERS = [
  {
    id: 'marcus',
    name: 'Marcus Chen',
    role: 'Master Barber',
    experience: '12 years',
    specialty: 'Classic cuts & fades',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    rating: 4.9,
    reviews: 234
  },
  {
    id: 'james',
    name: "James O'Connor",
    role: 'Senior Barber',
    experience: '8 years',
    specialty: 'Beard sculpting',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
    rating: 4.8,
    reviews: 189
  },
  {
    id: 'diego',
    name: 'Diego Martinez',
    role: 'Style Director',
    experience: '15 years',
    specialty: 'Modern textures',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face',
    rating: 5.0,
    reviews: 312
  }
];

export const TESTIMONIALS = [
  {
    name: 'Robert H.',
    text: 'Best barbershop experience in the city. Marcus understood exactly what I wanted.',
    rating: 5,
    service: 'The Classic'
  },
  {
    name: 'David K.',
    text: "The hot towel shave is absolutely world-class. I've never felt so refreshed.",
    rating: 5,
    service: 'The Straight Razor'
  },
  {
    name: 'Michael T.',
    text: 'Brought my son for his first cut. They made him feel like a true gentleman.',
    rating: 5,
    service: 'The Young Sir'
  }
];

export const BARBER_INFO = {
  name: "The Gentlemen's Barber",
  tagline: 'Where tradition meets modern craft',
  address: '123 Main Street, Downtown',
  phone: '(555) 123-4567',
  hours: 'Mon-Sat: 9AM - 6PM',
  image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1200&h=400&fit=crop'
};

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
