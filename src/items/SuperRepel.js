import BaseItem from './BaseItem.js';
import { useRepel } from './useRepel.js';

export default class SuperRepel extends BaseItem {
  constructor() {
    super({
      name: 'Super Repel',
      category: 'other',
      price: 500,
      description: 'Repels weak Pokémon for 200 steps.',
      onUse: useRepel(200),
    });
  }
}
