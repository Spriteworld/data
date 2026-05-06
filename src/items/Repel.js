import BaseItem from './BaseItem.js';

export default class Repel extends BaseItem {
  constructor() {
    super({
      name: 'Repel',
      category: 'other',
      price: 350,
      description: 'Repels weak Pokémon for 100 steps.',
    });
  }
}
