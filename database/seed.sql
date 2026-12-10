-- CampusStore seed data (Assignment 7)
-- Migrates the original A1-A5 campus catalogue into Supabase.
-- Run once, after schema.sql. Categories are protected by the UNIQUE name
-- (ON CONFLICT DO NOTHING). Products are only inserted when that exact
-- product name does not already exist in that category, so a rerun adds nothing.

INSERT INTO public.category (name, image)
VALUES
  ('Stationery', 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=400&q=70&auto=format&fit=crop'),
  ('Snacks', 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&q=70&auto=format&fit=crop'),
  ('Study Gear', 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=400&q=70&auto=format&fit=crop'),
  ('Bottles & Mugs', 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&q=70&auto=format&fit=crop'),
  ('Room Essentials', 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=400&q=70&auto=format&fit=crop'),
  ('Sports & Fitness', 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&q=70&auto=format&fit=crop')
ON CONFLICT (name) DO NOTHING;

-- Category IDs are resolved by name through the JOIN, never hardcoded.
-- Sports & Fitness intentionally has no products (valid empty category for the app).
-- Exam Clipboard starts with a temporary labelled placeholder image; queries.sql replaces it.
INSERT INTO public.products (name, category_id, quantity, price, image, stock)
SELECT seed.name, c.id, seed.quantity, seed.price, seed.image, seed.stock
FROM (VALUES
  ('Stationery', 'A5 Spiral Notebook', '200 pages', 60, 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&q=70&auto=format&fit=crop', 120),
  ('Stationery', 'Ruled Study Notepad', '100 sheets', 45, 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&q=70&auto=format&fit=crop', 80),
  ('Stationery', 'Sticky Notes Pad', '100 sheets', 35, 'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=400&q=70&auto=format&fit=crop', 150),
  ('Stationery', 'Black Gel Pen', '1 pen', 25, 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400&q=70&auto=format&fit=crop', 300),
  ('Snacks', 'Choco Chip Cookies', '150 g', 50, 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=70&auto=format&fit=crop', 60),
  ('Snacks', 'Instant Masala Noodles', '70 g', 30, 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=70&auto=format&fit=crop', 200),
  ('Snacks', 'Salted Potato Chips', '52 g', 20, 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&q=70&auto=format&fit=crop', 180),
  ('Snacks', 'Assorted Chocolate Box', '12 pieces', 199, 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&q=70&auto=format&fit=crop', 25),
  ('Study Gear', 'Over-Ear Headphones', '1 unit', 1299, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=70&auto=format&fit=crop', 10),
  ('Study Gear', 'Wireless Mouse', '1 unit', 549, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=70&auto=format&fit=crop', 30),
  ('Study Gear', 'Exam Clipboard', 'A4 size', 120, 'https://placehold.co/400x400/png?text=Exam+Clipboard', 45),
  ('Bottles & Mugs', 'Insulated Steel Bottle', '750 ml', 499, 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=70&auto=format&fit=crop', 40),
  ('Bottles & Mugs', 'Ceramic Coffee Mug', '350 ml', 199, 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&q=70&auto=format&fit=crop', 35),
  ('Room Essentials', 'Bedside Reading Lamp', '1 unit', 799, 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&q=70&auto=format&fit=crop', 15),
  ('Room Essentials', 'Jute Laundry Tote', '1 bag', 249, 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=400&q=70&auto=format&fit=crop', 50),
  ('Room Essentials', 'Cushion Cover Set', 'Set of 2', 349, 'https://images.unsplash.com/photo-1586105251261-72a756497a11?w=400&q=70&auto=format&fit=crop', 20)
) AS seed (category_name, name, quantity, price, image, stock)
JOIN public.category AS c ON c.name = seed.category_name
WHERE NOT EXISTS (
  SELECT 1 FROM public.products AS p
  WHERE p.category_id = c.id AND p.name = seed.name
);

SELECT
  (SELECT count(*) FROM public.category) AS categories,
  (SELECT count(*) FROM public.products) AS products;
