export type ServiceItem = {
  name: string;
  description: string;
  priceFrom?: string;
};

export type SiteData = {
  name: string;
  tagline: string;
  phone: string;
  address: string;
  hours: string[];
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  heroImage: string;
  gallery: string[];
  services: ServiceItem[];
  faqs: { q: string; a: string }[];
  seo: { title: string; description: string };
};

export const siteData: SiteData = {
  name: 'D & J Trends Studio',
  tagline: 'Full-service salon + spa in Coolidge, AZ',
  phone: '(520) 723-3160',
  address: '113 S Main St, Coolidge, AZ 85128',
  hours: [
    'Mon: 9:00 AM – 5:00 PM',
    'Tue–Thu: 9:00 AM – 6:00 PM',
    'Fri: 9:00 AM – 4:00 PM',
    'Sat–Sun: Closed'
  ],
  primaryCta: {
    label: 'Book Now',
    href: '#contact'
  },
  secondaryCta: {
    label: 'Call Now',
    href: 'tel:+15207233160'
  },
  heroImage:
    'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1400&q=80',
  gallery: [
    'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80'
  ],
  services: [
    {
      name: 'Cuts & Styling',
      description: 'Precision cuts and styling tailored to your look.',
      priceFrom: '$35+'
    },
    {
      name: 'Color Services',
      description: 'Highlights, full color, and refresh treatments.',
      priceFrom: '$75+'
    },
    {
      name: 'Spa & Nails',
      description: 'Relaxing treatments and beauty services in one stop.',
      priceFrom: '$30+'
    }
  ],
  faqs: [
    {
      q: 'Do you accept walk-ins?',
      a: 'Yes, when availability allows. Booking ahead is recommended for best time slots.'
    },
    {
      q: 'How do I book an appointment?',
      a: 'Use the Book Now button or call us directly to reserve your service.'
    },
    {
      q: 'Where are you located?',
      a: 'We are located in downtown Coolidge at 113 S Main St.'
    }
  ],
  seo: {
    title: 'D & J Trends Studio | Salon & Spa in Coolidge, AZ',
    description:
      'Book salon and spa services at D & J Trends Studio in Coolidge, AZ. Hair, beauty, and friendly local service.'
  }
};
