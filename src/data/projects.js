export const projects = [
  {
    slug: 'salon-booking-platform',
    title: 'Salon Booking Platform',
    category: 'Booking System',
    description: 'Real-time appointment scheduling with automated SMS reminders and staff calendar sync.',
    tags: ['React', 'Node.js', 'MongoDB'],
    image: 'https://res.cloudinary.com/di6j5mhfx/image/upload/v1784676742/Booking_System_mockup_yuuag3.png',
    speed: 20,
    fullDescription:
      'A complete booking platform built for a salon business, replacing manual phone scheduling with a self-serve system clients actually use.',
    challenge:
      'The client was losing bookings to missed calls and double-bookings caused by manually tracking staff availability.',
    solution:
      'Built a real-time scheduling engine with per-staff calendars, automated SMS reminders, and a simple admin dashboard for managing appointments.',
    results: ['40% drop in missed appointments', 'Zero double-bookings since launch', 'Staff save ~5 hrs/week on scheduling'],
  },
  {
    slug: 'fashion-store-checkout',
    title: 'Fashion Store Checkout',
    category: 'E-commerce',
    description: 'Full storefront with Stripe checkout, inventory sync, and a mobile-first product browsing experience.',
    tags: ['Next.js', 'Stripe', 'PostgreSQL'],
    image: 'https://res.cloudinary.com/di6j5mhfx/image/upload/v1784676743/._E-commerce_mockup_ij005q.png',
    speed: 30,
    fullDescription:
      'A full online store built to move an existing WhatsApp-based fashion business onto a proper e-commerce platform.',
    challenge:
      'Orders were being tracked manually through chat, leading to errors in stock counts and slow checkout for customers.',
    solution:
      'Built a storefront with live inventory sync, Stripe checkout, and a mobile-first browsing flow since most traffic came from Instagram.',
    results: ['3x faster checkout time', 'Inventory errors eliminated', 'Mobile conversion up significantly'],
  },
  {
    slug: 'team-analytics-dashboard',
    title: 'Team Analytics Dashboard',
    category: 'SaaS',
    description: 'Multi-tenant SaaS with subscription billing, role-based access, and real-time usage dashboards.',
    tags: ['React', 'Node.js', 'Stripe'],
    image: 'https://res.cloudinary.com/di6j5mhfx/image/upload/v1784676743/saas_dashboard_image_xwarb2.png',
    speed: 20,
    fullDescription:
      'A multi-tenant SaaS dashboard giving teams visibility into their own usage data, with tiered subscription plans.',
    challenge:
      'The product needed to support multiple teams securely, each with their own data and permission levels, plus recurring billing.',
    solution:
      'Architected a multi-tenant backend with role-based access control, Stripe subscription billing, and real-time dashboard charts.',
    results: ['Supports 3 subscription tiers', 'Scales to multiple teams per account', 'Real-time data refresh under 1s'],
  },
]