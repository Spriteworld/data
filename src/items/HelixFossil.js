import BaseItem from './BaseItem.js';

export default class HelixFossil extends BaseItem {
  constructor() {
    super({
      name: 'Helix Fossil',
      category: 'key',
      description: 'A fossil of a prehistoric Pokémon that lived in the sea.',
    });
  }
}
