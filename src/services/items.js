
import { getAllItems } from './db.js';
export async function listItems() {
  const items = await getAllItems();
  return items.map(({ id, name }) => ({ id, name }));
}
