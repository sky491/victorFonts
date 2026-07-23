import { CalendarCheck, ShoppingCart, Layers } from 'lucide-react'

export const LEGIT_SERVICE_URL = 'https://your-legit-service-link.com' // TODO: replace with real link

export const services = [
  {
    icon: CalendarCheck,
    title: 'Booking Systems',
    description:
      'Custom scheduling and reservation platforms — appointments, availability, payments, and reminders, built around how your business actually runs.',
    features: ['Real-time availability', 'Payment integration', 'Automated reminders'],
    speed: 15,
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce',
    description:
      'Full online stores from product catalog to checkout — fast, secure, and built to convert visitors into paying customers.',
    features: ['Secure checkout', 'Inventory management', 'Mobile-first design'],
    speed: 25,
  },
  {
    icon: Layers,
    title: 'SaaS Software',
    description:
      'End-to-end SaaS builds — user auth, subscriptions, dashboards, and the backend logic that turns your idea into a real product.',
    features: ['User authentication', 'Subscription billing', 'Scalable architecture'],
    speed: 15,
  },
]