import BaseItem from './BaseItem.js';

export default class DomeFossil extends BaseItem {
  constructor() {
    super({
      name: 'Dome Fossil',
      category: 'key',
      description: 'A fossil of a prehistoric Pokémon that lived on land.',
    });
  }
}
