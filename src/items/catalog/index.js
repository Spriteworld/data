import BaseItem from '../BaseItem.js';
import { ITEM_CATALOG_GEN3 } from './gen_3.js';

export { ITEM_CATALOG_GEN3 };

/** Catalogue pocket → BaseItem category (the bag pocket a game files the item in; docs/items.md). */
const POCKET_CATEGORY = {
  items: 'other',
  balls: 'balls',
  tm_hm: 'tm',
  berries: 'berry',
  key: 'key',
};

/**
 * A plain item built from the Gen 3 catalogue, for the items with no class of their own: TMs, berries, held items,
 * valuables (docs/items.md "Catalogue items"). It has the catalogue's name, price, description and pocket; it does
 * nothing when used (a held item's effect comes from getHeldItem, by the same id).
 * @param {string} id - catalogue id: 'star_piece', 'tm01_focus_punch'
 * @returns {BaseItem}
 */
export function catalogItem(id) {
  const entry = ITEM_CATALOG_GEN3[id];
  if (!entry) throw new Error(`no catalogue item '${id}'`);
  const item = new BaseItem({
    id,
    name: entry.name,
    description: entry.description,
    category: entry.move && id.startsWith('hm') ? 'hm' : POCKET_CATEGORY[entry.pocket],
    price: entry.price,
  });
  if (entry.move) item.move = entry.move;
  return item;
}

/**
 * Catalogue items for a world's item list.
 * @param {string[]|((id: string, entry: object) => boolean)} which - ids, or a test on each catalogue entry
 * @returns {BaseItem[]}
 */
export function catalogItems(which) {
  const ids = typeof which === 'function'
    ? Object.keys(ITEM_CATALOG_GEN3).filter(id => which(id, ITEM_CATALOG_GEN3[id]))
    : which;
  return ids.map(catalogItem);
}
