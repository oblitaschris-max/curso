import { Content } from './types';

export const content: Record<'es' | 'en', Content> = {
  es: {
    nav: [
      { label: 'Inicio', href: '#inicio' },
      { label: 'Nosotros', href: '#nosotros' },
      { label: 'Servicios', href: '#servicios' },
      { label: 'Galería', href: '#galeria' },
      { label: 'Contacto', href: '#contacto' },
    ],
    hero: {
      title: 'Over the Mountains Tours',
      tagline: 'Descubre el alma del Imperio Inca',
      cta: 'Reserva tu Tour',
    },
    about: {
      title: 'Sobre Nosotros',
      text: 'En Over the Mountains Tours, nos apasiona compartir la riqueza histórica y cultural de Cusco. Contamos con guías certificados de amplia experiencia, comprometidos con brindar un turismo responsable, auténtico y profundamente educativo en cada uno de nuestros recorridos por museos, centros arqueológicos y la maravilla de Machu Picchu.',
    },
    services: {
      title: 'Nuestros Servicios',
      items: [
        {
          title: 'Servicio de Guiado',
          description: 'Tours especializados en museos, sitios arqueológicos (Sacsayhuamán, Qorikancha, Ollantaytambo) y Machu Picchu. Guías bilingües expertos.',
          icon: 'MapPin',
        },
        {
          title: 'Briefing Turístico',
          description: 'Sesión informativa previa al tour: historia, contexto cultural, recomendaciones de vestimenta y aclimatación a la altitud.',
          icon: 'Info',
        },
      ],
    },
    whyUs: {
      title: '¿Por qué elegirnos?',
      items: [
        { title: 'Guías expertos certificados', icon: 'Award' },
        { title: 'Atención personalizada', icon: 'UserCheck' },
        { title: 'Grupos reducidos', icon: 'Users' },
        { title: 'Experiencia cultural profunda', icon: 'History' },
        { title: 'Puntualidad garantizada', icon: 'Clock' },
      ],
    },
    gallery: {
      title: 'Nuestra Galería',
    },
    testimonials: {
      title: 'Lo que dicen nuestros viajeros',
      items: [
        {
          name: 'Sarah Johnson',
          country: 'Estados Unidos',
          text: 'Una experiencia increíble. Nuestro guía tenía un conocimiento profundo de la historia Inca que no encontrarías en ningún libro.',
          rating: 5,
        },
        {
          name: 'Carlos Mendoza',
          country: 'España',
          text: 'Excelente servicio y puntualidad. El briefing previo nos ayudó mucho a prepararnos para la caminata.',
          rating: 5,
        },
      ],
    },
    contact: {
      title: 'Contacto y Reservas',
      name: 'Nombre',
      email: 'Correo electrónico',
      date: 'Fecha del tour',
      destination: 'Destino de interés',
      message: 'Mensaje',
      send: 'Enviar Mensaje',
      info: {
        phone: 'Teléfono / WhatsApp: 984711627',
        payment: 'Métodos de pago: Efectivo · Yape',
        location: 'Ubicación: Cusco, Perú',
      },
    },
  },
  en: {
    nav: [
      { label: 'Home', href: '#inicio' },
      { label: 'About', href: '#nosotros' },
      { label: 'Services', href: '#servicios' },
      { label: 'Gallery', href: '#galeria' },
      { label: 'Contact', href: '#contacto' },
    ],
    hero: {
      title: 'Over the Mountains Tours',
      tagline: 'Your Expert Guide Through the Heart of the Andes',
      cta: 'Book Your Tour',
    },
    about: {
      title: 'About Us',
      text: 'At Over the Mountains Tours, we are passionate about sharing the historical and cultural richness of Cusco. We have certified guides with extensive experience, committed to providing responsible, authentic, and deeply educational tourism in each of our tours through museums, archaeological centers, and the wonder of Machu Picchu.',
    },
    services: {
      title: 'Our Services',
      items: [
        {
          title: 'Guiding Service',
          description: 'Specialized tours in museums, archaeological sites (Sacsayhuamán, Qorikancha, Ollantaytambo), and Machu Picchu. Expert bilingual guides.',
          icon: 'MapPin',
        },
        {
          title: 'Tourist Briefing',
          description: 'Pre-tour information session: history, cultural context, clothing recommendations, and altitude acclimatization.',
          icon: 'Info',
        },
      ],
    },
    whyUs: {
      title: 'Why Choose Us?',
      items: [
        { title: 'Certified expert guides', icon: 'Award' },
        { title: 'Personalized attention', icon: 'UserCheck' },
        { title: 'Small groups', icon: 'Users' },
        { title: 'Deep cultural experience', icon: 'History' },
        { title: 'Guaranteed punctuality', icon: 'Clock' },
      ],
    },
    gallery: {
      title: 'Our Gallery',
    },
    testimonials: {
      title: 'What our travelers say',
      items: [
        {
          name: 'Sarah Johnson',
          country: 'USA',
          text: 'An incredible experience. Our guide had a deep knowledge of Inca history that you wouldn\'t find in any book.',
          rating: 5,
        },
        {
          name: 'Carlos Mendoza',
          country: 'Spain',
          text: 'Excellent service and punctuality. The pre-briefing helped us a lot to prepare for the walk.',
          rating: 5,
        },
      ],
    },
    contact: {
      title: 'Contact & Reservations',
      name: 'Name',
      email: 'Email',
      date: 'Tour date',
      destination: 'Destination of interest',
      message: 'Message',
      send: 'Send Message',
      info: {
        phone: 'Phone / WhatsApp: 984711627',
        payment: 'Payment methods: Cash · Yape',
        location: 'Location: Cusco, Peru',
      },
    },
  },
};
