// Edit these values to update details across the whole site.
export const site = {
  name: 'Oliver Glozik',
  url: 'https://oliverglozik.com',
  tagline: 'Hypnosis, Breathwork & Coaching',
  // TODO: replace with Oliver's city once known. Keep it short ("Lisbon", "Austin, TX").
  city: '',
  email: 'info@oliverglozik.com',
  instagram: 'https://www.instagram.com/oliverglzk/',
  youtube: 'https://www.youtube.com/@oliverglzk',
  bookingUrl: '/contact/',
  // The legal seller, required on the site by Colombian consumer law (Ley 1480, art. 50).
  // Must match the RUT / Cámara de Comercio registration.
  company: {
    name: 'Y Retreat SAS',
    nit: '901830516-8',
    address: 'Calle 27 # 80 – 52, Oficina 401, Medellín 050025, Colombia',
    // Shown on /terms/ and /privacy/ as a WhatsApp link.
    phone: '+57 310 500 9814',
  },
  stats: [
    { value: '1,000+', label: 'lives transformed' },
    { value: '100+', label: 'retreats hosted' },
    { value: '3,500+', label: 'hours of work with the subconscious mind' },
    { value: '6.2M+', label: 'views on my breathwork videos' },
  ],
};

// "in Lisbon & Online" when a city is set, otherwise "Online & In Person".
export const where = site.city ? `in ${site.city} & Online` : 'Online & In Person';

export const services = [
  {
    href: '/coaching/',
    title: 'Personal coaching',
    blurb: '1:1 programmes for change that lasts.',
  },
  {
    href: '/breathwork/',
    title: 'Breathwork',
    blurb: 'Somatic and conscious connected sessions.',
  },
  {
    href: '/hypnosis/',
    title: 'Hypnosis',
    blurb: 'Hypnosis in person or online.',
  },
  {
    href: '/retreats/',
    title: 'Retreats',
    blurb: 'Multi-day immersions combining all of it.',
  },
];
