export type Category = {
  id: string;
  name: string;
  image: string;
};

export type CategoryRow = {
  id: number;
  name: string;
  image: string;
};

export function toCategory(row: CategoryRow): Category {
  return { id: String(row.id), name: row.name, image: row.image };
}
