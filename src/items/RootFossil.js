import BaseItem from './BaseItem.js';

export default class RootFossil extends BaseItem {
  constructor() {
    super({
      name: 'Root Fossil',
      category: 'key',
      description: 'A fossil of a prehistoric plant Pokémon that lived in the sea.',
    });
  }
}
