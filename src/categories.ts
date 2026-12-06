export const CATEGORIES = [
  { slug: 'bedroom', name: 'Bedroom Ideas', blurb: 'Cozy, clever ideas for small bedrooms.', color: '#c9a38a' },
  { slug: 'living-room', name: 'Living Room', blurb: 'Make a small living room feel open and inviting.', color: '#9fb39a' },
  { slug: 'kitchen', name: 'Kitchen & Organization', blurb: 'Storage hacks and layouts for tiny kitchens.', color: '#d4b483' },
  { slug: 'apartment', name: 'Apartment Living', blurb: 'Studio and rental-friendly ideas.', color: '#a7b8c9' },
  { slug: 'bathroom', name: 'Bathroom', blurb: 'Small bathroom upgrades on a budget.', color: '#b9a9c9' },
  { slug: 'seasonal', name: 'Seasonal Decor', blurb: 'Holiday and seasonal styling for small spaces.', color: '#c98a8a' },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]['slug'];

export const categoryBySlug = (slug: string) => CATEGORIES.find((c) => c.slug === slug) ?? CATEGORIES[0];
