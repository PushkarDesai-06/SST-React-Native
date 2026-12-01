export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 'p1',
    categoryId: 'stationery',
    name: 'A5 Spiral Notebook',
    price: 60,
    quantity: '200 pages',
    image:
      'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: 'p2',
    categoryId: 'stationery',
    name: 'Ruled Study Notepad',
    price: 45,
    quantity: '100 sheets',
    image:
      'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: 'p3',
    categoryId: 'stationery',
    name: 'Sticky Notes Pad',
    price: 35,
    quantity: '100 sheets',
    image:
      'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: 'p4',
    categoryId: 'stationery',
    name: 'Black Gel Pen',
    price: 25,
    quantity: '1 pen',
    image:
      'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: 'p5',
    categoryId: 'snacks',
    name: 'Choco Chip Cookies',
    price: 50,
    quantity: '150 g',
    image:
      'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: 'p6',
    categoryId: 'snacks',
    name: 'Instant Masala Noodles',
    price: 30,
    quantity: '70 g',
    image:
      'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: 'p7',
    categoryId: 'snacks',
    name: 'Salted Potato Chips',
    price: 20,
    quantity: '52 g',
    image:
      'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: 'p8',
    categoryId: 'snacks',
    name: 'Assorted Chocolate Box',
    price: 199,
    quantity: '12 pieces',
    image:
      'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: 'p9',
    categoryId: 'study-gear',
    name: 'Over-Ear Headphones',
    price: 1299,
    quantity: '1 unit',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: 'p10',
    categoryId: 'study-gear',
    name: 'Wireless Mouse',
    price: 549,
    quantity: '1 unit',
    image:
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: 'p11',
    categoryId: 'study-gear',
    name: 'Exam Clipboard',
    price: 120,
    quantity: 'A4 size',
    image:
      'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: 'p12',
    categoryId: 'bottles',
    name: 'Insulated Steel Bottle',
    price: 499,
    quantity: '750 ml',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: 'p13',
    categoryId: 'bottles',
    name: 'Ceramic Coffee Mug',
    price: 199,
    quantity: '350 ml',
    image:
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: 'p14',
    categoryId: 'room-essentials',
    name: 'Bedside Reading Lamp',
    price: 799,
    quantity: '1 unit',
    image:
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: 'p15',
    categoryId: 'room-essentials',
    name: 'Jute Laundry Tote',
    price: 249,
    quantity: '1 bag',
    image:
      'https://images.unsplash.com/photo-1544816155-12df9643f363?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: 'p16',
    categoryId: 'room-essentials',
    name: 'Cushion Cover Set',
    price: 349,
    quantity: 'Set of 2',
    image:
      'https://images.unsplash.com/photo-1586105251261-72a756497a11?w=400&q=70&auto=format&fit=crop',
  },
];
