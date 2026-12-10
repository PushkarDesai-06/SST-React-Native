-- CampusStore query exercises (Assignment 7)
-- Run each numbered block on its own in the SQL Editor after seed.sql.
-- Only Q8 changes data, and it targets exactly one row.

-- Q1a. All categories
SELECT id, name, image, created_at
FROM public.category
ORDER BY id;

-- Q1b. All products
SELECT id, name, category_id, quantity, price, stock, is_available
FROM public.products
ORDER BY id;

-- Q2. Products of one selected category, resolved by name instead of a guessed id
SELECT p.id, p.name, p.quantity, p.price
FROM public.products AS p
WHERE p.category_id = (SELECT id FROM public.category WHERE name = 'Snacks')
ORDER BY p.name;

-- Q3. Case-insensitive partial name search
SELECT id, name, price
FROM public.products
WHERE name ILIKE '%NOTE%'
ORDER BY name;

-- Q4a. Products priced below ₹100
SELECT id, name, price
FROM public.products
WHERE price < 100
ORDER BY price ASC, name;

-- Q4b. All products sorted by ascending price
SELECT id, name, price
FROM public.products
ORDER BY price ASC, name;

-- Q5. Join products to their category names
SELECT p.name AS product, c.name AS category, p.price
FROM public.products AS p
JOIN public.category AS c ON c.id = p.category_id
ORDER BY c.name, p.name;

-- Q6. Count products per category, including categories without products (LEFT JOIN)
SELECT c.name AS category, count(p.id) AS total_products
FROM public.category AS c
LEFT JOIN public.products AS p ON p.category_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id;

-- Q7. Before the update: Exam Clipboard still has its temporary placeholder image
SELECT id, name, image
FROM public.products
WHERE name = 'Exam Clipboard';

-- Q8. Targeted update: replace that placeholder with a real photo (expected: exactly 1 row)
UPDATE public.products
SET image = 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&q=70&auto=format&fit=crop'
WHERE name = 'Exam Clipboard'
  AND category_id = (SELECT id FROM public.category WHERE name = 'Study Gear')
RETURNING id, name, image;

-- Q9. Verify: only Exam Clipboard changed, and no placeholder images remain
SELECT id, name, image
FROM public.products
WHERE name = 'Exam Clipboard' OR image LIKE 'https://placehold.co/%';
