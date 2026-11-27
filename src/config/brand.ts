export const STOREFRONT_HREF = '/?view=home';

export const BRAND = {
  name: 'Red Flames',
  tagline: 'Good food. Great moments.',
  logo: '/images/logo.png',
  colors: { primary: '#ED2C32', dark: '#201E1E', light: '#FFF8EF', accent: '#F5A623' },
  whatsappNumber: '234XXXXXXXXXX',
  phone: '+234 XXX XXX XXXX',
  address: '[Street, Area, City, Nigeria]',
  hours: 'Mon to Sun, 10:00 AM to 10:00 PM',
  instagram: 'https://www.instagram.com/redflames.ng/',
  mapEmbedUrl: '',
  currency: '₦',
  deliveryFee: 1500,
  hero: '/images/jollof-hero.webp',
  dining: '/images/red-flames-table.jpg',
  diningPost: 'https://www.instagram.com/p/DfwGODPoD5R/',
  reel: '/media/red-flames-reel.mp4',
  reelPoster: '/images/red-flames-reel.jpg',
  reelPost: 'https://www.instagram.com/reel/Dcn72sUtrWh/',
  deliveryEstimate: '35–50 min',
  pickupEstimate: '20–30 min',
} as const;

export const COPY = {
  heroLead: 'Smoky Nigerian favourites, straight off the grill.',
  story: 'At Red Flames, it starts with a hot grill, a good pepper blend and time to let the smoke do its work. Come for the jollof, linger over a Chapman, and bring someone who always asks for a bite.',
  reviews: [
    'The jollof had proper smoky flavour, and the chicken was still juicy.',
    'The suya came with plenty of onions and just the right amount of heat.',
    'We shared a grill platter and had Chapman all round.',
  ],
  faq: [
    ['Where do you deliver?', 'Delivery is intended for nearby neighbourhoods. Confirm coverage with the restaurant on WhatsApp.'],
    ['How long does an order take?', 'The sample estimate is 35–50 minutes for delivery or 20–30 minutes for pickup.'],
    ['Do I need to reserve a table?', 'Walk-ins are welcome in this demo. We suggest a reservation for groups or busy evenings.'],
    ['How can I pay?', 'You can preview the online payment flow or prepare an order for WhatsApp. The demo does not take payments.'],
  ],
} as const;
