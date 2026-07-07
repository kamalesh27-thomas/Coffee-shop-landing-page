import { MenuItem, FeatureCard, Testimonial, GalleryItem, SpecialOffer, StatItem } from './types';

// Importing our high-quality generated assets
import heroBg from './assets/images/hero_coffee_bg_1783432648293.jpg';
import signatureLatteImg from './assets/images/signature_latte_1783432662865.jpg';
import baristaImg from './assets/images/barista_brewing_1783432678846.jpg';
import cafeInteriorImg from './assets/images/cafe_interior_1783432696693.jpg';

export const IMAGES = {
  heroBg,
  signatureLatteImg,
  baristaImg,
  cafeInteriorImg,
  beansImg: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop',
};

export const FEATURE_CARDS: FeatureCard[] = [
  {
    id: 'feat-1',
    title: 'Premium Coffee Beans',
    description: 'Our beans are sustainably sourced from the highest altitude micro-climates worldwide, then roasted to precision in-house.',
    icon: 'Coffee',
  },
  {
    id: 'feat-2',
    title: 'Expert Baristas',
    description: 'Our world-class baristas treat coffee brewing as a mastercraft, blending traditional art with advanced extraction science.',
    icon: 'Sparkles',
  },
  {
    id: 'feat-3',
    title: 'Organic Ingredients',
    description: 'We prioritize pure, non-GMO, organic milks, handcrafted syrups, and raw natural sweeteners to respect your body and palate.',
    icon: 'Leaf',
  },
];

export const WHY_CHOOSE_US_CARDS = [
  {
    id: 'choose-1',
    title: 'Freshly Roasted Daily',
    description: 'We small-batch roast every single morning to guarantee the preservation of volatile aromatic oils.',
    icon: 'Flame',
  },
  {
    id: 'choose-2',
    title: 'Premium Arabica Beans',
    description: '100% single-origin Arabica certified with a specialty grading score above 85 points.',
    icon: 'Award',
  },
  {
    id: 'choose-3',
    title: 'Cozy Ambience',
    description: 'Warm lighting, soft jazz, ergonomic seating, and acoustic paneling form the perfect haven.',
    icon: 'Home',
  },
  {
    id: 'choose-4',
    title: 'Free High-Speed Wi-Fi',
    description: 'Blazing fast 500 Mbps connection with abundant power sockets at every single table.',
    icon: 'Wifi',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // COFFEE SECTION
  {
    id: 'menu-espresso',
    name: 'Espresso',
    description: 'Rich, bold, and intense double-shot extraction of our signature dark roast.',
    price: 149,
    image: 'https://images.unsplash.com/photo-1510705315407-40f4e3eb1697?q=80&w=600&auto=format&fit=crop',
    category: 'coffee',
    tag: 'Classic',
  },
  {
    id: 'menu-cappuccino',
    name: 'Cappuccino',
    description: 'Perfect harmony of espresso, steamed milk, and a luxurious cloud of velvety foam.',
    price: 189,
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=600&auto=format&fit=crop',
    category: 'coffee',
    tag: 'Popular',
  },
  {
    id: 'menu-latte',
    name: 'Caffè Latte',
    description: 'Double espresso pulled over silky steamed milk with a delicate layer of microfoam.',
    price: 199,
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600&auto=format&fit=crop',
    category: 'coffee',
  },
  {
    id: 'menu-mocha',
    name: 'Caffè Mocha',
    description: 'Decadent fusion of rich espresso, molten dark Belgian chocolate, and steamed milk.',
    price: 219,
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?q=80&w=600&auto=format&fit=crop',
    category: 'coffee',
    tag: 'Indulgent',
  },
  {
    id: 'menu-americano',
    name: 'Americano',
    description: 'Smooth double shot espresso diluted with precisely heated water for clean clarity.',
    price: 159,
    image: 'https://images.unsplash.com/photo-1551046713-bc47f9987f0f?q=80&w=600&auto=format&fit=crop',
    category: 'coffee',
  },
  {
    id: 'menu-flatwhite',
    name: 'Flat White',
    description: 'Robust double ristretto shots topped with smooth, thin steamed whole milk.',
    price: 199,
    image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?q=80&w=600&auto=format&fit=crop',
    category: 'coffee',
  },

  // COLD DRINKS SECTION
  {
    id: 'menu-coldbrew',
    name: 'Cold Brew',
    description: 'Beans steeped in cold spring water for 18 hours, presenting an exceptionally smooth cup.',
    price: 179,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=600&auto=format&fit=crop',
    category: 'cold',
    tag: 'Signature',
  },
  {
    id: 'menu-icedlatte',
    name: 'Iced Latte',
    description: 'Chilled espresso and cold organic milk poured over crystal-clear ice blocks.',
    price: 199,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=600&auto=format&fit=crop',
    category: 'cold',
  },
  {
    id: 'menu-frappuccino',
    name: 'Creamy Frappuccino',
    description: 'Blended espresso, ice, cream, and our signature sweet syrup topped with real whipped cream.',
    price: 249,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=600&auto=format&fit=crop',
    category: 'cold',
    tag: 'Bestseller',
  },

  // DESSERTS SECTION
  {
    id: 'menu-chocolatecake',
    name: 'Belgian Chocolate Cake',
    description: 'Decadent multi-layered chocolate sponge covered in dense cocoa ganache.',
    price: 229,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=600&auto=format&fit=crop',
    category: 'desserts',
    tag: 'Chef Choice',
  },
  {
    id: 'menu-cheesecake',
    name: 'New York Cheesecake',
    description: 'Rich, dense, and wonderfully smooth cream cheese baked over a buttery graham crust.',
    price: 249,
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=600&auto=format&fit=crop',
    category: 'desserts',
  },
  {
    id: 'menu-croissant',
    name: 'Buttery Croissant',
    description: 'Light, flaky French pastry baked to a deep golden brown with authentic butter.',
    price: 119,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=600&auto=format&fit=crop',
    category: 'desserts',
    tag: 'Freshly Baked',
  },
  {
    id: 'menu-brownie',
    name: 'Fudge Walnut Brownie',
    description: 'Fudgy chocolate brownie loaded with toasted walnuts and drizzled with warm fudge.',
    price: 149,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=600&auto=format&fit=crop',
    category: 'desserts',
  },
];

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: 'offer-1',
    title: 'Morning Combo',
    badge: 'Daily 8:00 AM - 11:00 AM',
    description: 'Fuel your morning with any classic Hot Espresso/Cappuccino and a freshly baked Buttery Croissant.',
    discount: '20% OFF',
    code: 'RISEANDSHINE',
  },
  {
    id: 'offer-2',
    title: 'Weekend Special',
    badge: 'Saturday & Sunday',
    description: 'Bring a friend! Buy any two hand-crafted lattes or cold brews and receive a free slice of New York Cheesecake.',
    discount: 'Buy 2 Get 1 Free',
    code: 'WEEKENDHAVEN',
  },
  {
    id: 'offer-3',
    title: 'Student Discount',
    badge: 'All Day, Every Day',
    description: 'Take a productive study break. Present a valid student ID to enjoy any espresso beverage and study in quiet.',
    discount: '15% OFF',
    code: 'STUDENTBEAT',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Pouring Coffee Art',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'gal-2',
    title: 'Expert Barista At Work',
    image: baristaImg,
  },
  {
    id: 'gal-3',
    title: 'Our Warm Haven Interior',
    image: cafeInteriorImg,
  },
  {
    id: 'gal-4',
    title: 'Selected Arabica Beans',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'gal-5',
    title: 'Artisanal Belgian Desserts',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'gal-6',
    title: 'Customers Enjoying the Brew',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Aishwarya Sen',
    profession: 'Software Architect',
    rating: 5,
    review: 'Absolutely the best coffee I have ever tasted! The Flat White is pulling perfect notes, and the acoustic design makes it my favourite workspace.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 'test-2',
    name: 'Rohan Malhotra',
    profession: 'Food Photographer & Critic',
    rating: 5,
    review: 'The visual design of Brew Haven is mirrored in their cup craft. The Signature Caramel Latte is not just a drink; it is photographic art that tastes heavenly.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 'test-3',
    name: 'Sneha Fernandez',
    profession: 'Student & Freelance Writer',
    rating: 5,
    review: 'Brew Haven is my absolute happy place. Cozy ambient lighting, extremely friendly baristas, and a student discount that makes premium beans accessible.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
  },
];

export const STATS: StatItem[] = [
  { id: 'stat-customers', value: 5000, suffix: '+', label: 'Happy Customers' },
  { id: 'stat-varieties', value: 50, suffix: '+', label: 'Coffee Varieties' },
  { id: 'stat-baristas', value: 15, suffix: '+', label: 'Expert Baristas' },
  { id: 'stat-experience', value: 10, suffix: '+', label: 'Years Experience' },
];
