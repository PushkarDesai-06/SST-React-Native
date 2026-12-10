export type Product = {
  id: string;
  name: string;
  image: string;
  category_id: string;
  quantity: string;
  price: number;
};

export type ProductRow = {
  id: number;
  name: string;
  image: string;
  category_id: number;
  quantity: string;
  price: number | string;
};

export function toProduct(row: ProductRow): Product {
  return {
    id: String(row.id),
    name: row.name,
    image: row.image,
    category_id: String(row.category_id),
    quantity: row.quantity,
    price: Number(row.price),
  };
}
