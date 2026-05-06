import BaseItem from './BaseItem.js';

export default class SuperRepel extends BaseItem {
  constructor() {
    super({
      name: 'Super Repel',
      category: 'other',
      price: 500,
      description: 'Repels weak Pokémon for 200 steps.',
    });
  }
}
