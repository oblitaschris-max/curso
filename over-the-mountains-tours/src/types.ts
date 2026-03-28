export type Language = 'es' | 'en';

export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  name: string;
  country: string;
  text: string;
  rating: number;
}

export interface Content {
  nav: NavLink[];
  hero: {
    title: string;
    tagline: string;
    cta: string;
  };
  about: {
    title: string;
    text: string;
  };
  services: {
    title: string;
    items: Service[];
  };
  whyUs: {
    title: string;
    items: { title: string; icon: string }[];
  };
  gallery: {
    title: string;
  };
  testimonials: {
    title: string;
    items: Testimonial[];
  };
  contact: {
    title: string;
    name: string;
    email: string;
    date: string;
    destination: string;
    message: string;
    send: string;
    info: {
      phone: string;
      payment: string;
      location: string;
    };
  };
}
