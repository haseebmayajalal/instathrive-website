export const SITE_CONFIG = {
  firmName: 'InstaThrive',
  slogan: 'File it, and grow',
  tagline: '100% Canadian cloud accounting built for individuals and small businesses.',
  location: 'Greater Toronto Area, ON',
  serviceAreaText:
    'Based in the Greater Toronto Area (Ontario) and proudly serving individuals and small businesses remotely across Canada.',
  email: 'info@instathrive.ca',
  phone: '(647) 898-9653',
  phoneHref: 'tel:+16478989653',
  // Paste your Crisp Website ID here (from crisp.chat -> Settings -> Website Settings -> Setup) to activate live mobile chat:
  crispWebsiteId: '',
  links: {
    clientPortal: 'https://portal.placeholder-link.com',
    booking:
      'https://bookings.cloud.microsoft/owa/calendar/InstaThriveAccounting1@instathrive.ca/bookings/',
    calendly:
      'https://bookings.cloud.microsoft/owa/calendar/InstaThriveAccounting1@instathrive.ca/bookings/',
  },
};

export const NAV_LINKS = [
  { label: 'Services', type: 'route', to: '/services' },
  { label: 'Pricing', type: 'anchor', href: '#pricing' },
  { label: 'Free Tools', type: 'route', to: '/tools' },
  { label: 'Insights', type: 'route', to: '/blog' },
  { label: 'About', type: 'anchor', href: '#about' },
  { label: 'FAQ', type: 'anchor', href: '#faq' },
];
