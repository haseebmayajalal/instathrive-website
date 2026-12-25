export const SITE_CONFIG = {
  firmName: 'InstaThrive',
  slogan: 'File it, and grow',
  tagline: '100% Canadian cloud accounting built for individuals and small businesses.',
  location: 'Brampton, ON',
  serviceAreaText:
    'Proudly serving individuals and small businesses in Brampton, Mississauga, Toronto, Vaughan, Oakville, Burlington, Markham, the Greater Toronto Area (GTA), and remotely across Ontario.',
  email: 'info@instathrive.ca',
  phone: '(905) 555-0194',
  phoneHref: 'tel:+19055550194',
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
  { label: 'Free Tools', type: 'anchor', href: '#free-tools' },
  { label: 'Insights', type: 'route', to: '/blog' },
  { label: 'About', type: 'anchor', href: '#about' },
  { label: 'FAQ', type: 'anchor', href: '#faq' },
];
