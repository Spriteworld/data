import BaseItem from './BaseItem.js';

export default class MaxRepel extends BaseItem {
  constructor() {
    super({
      name: 'Max Repel',
      category: 'other',
      price: 700,
      description: 'Repels weak Pokémon for 250 steps.',
    });
  }
}
