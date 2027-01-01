import BaseItem from './BaseItem.js';

/** Evolves the Pokémon that need a trade (`getItemEvolution`), as Legends: Arceus's Linking Cord does. */
export default class LinkCable extends BaseItem {
  constructor() {
    super({
      name: 'Link Cable',
      category: 'other',
      price: 2100,
      description: 'Evolves Pokémon that evolve when traded. Some must hold an item as well.',
    });
  }
}
