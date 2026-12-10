import type { Category } from '@/types/category';

// Temporary A9 copy for the category screen only. IDs match the seeded Supabase rows.
// Home already reads categories from Supabase; this file is deleted in A10.
export const categories: Category[] = [
  {
    id: '5',
    name: 'Stationery',
    image:
      'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: '6',
    name: 'Snacks',
    image:
      'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: '7',
    name: 'Study Gear',
    image:
      'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: '8',
    name: 'Bottles & Mugs',
    image:
      'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: '9',
    name: 'Room Essentials',
    image:
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: '10',
    name: 'Sports & Fitness',
    image:
      'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&q=70&auto=format&fit=crop',
  },
];
