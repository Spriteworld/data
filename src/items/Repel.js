import BaseItem from './BaseItem.js';
import { useRepel } from './useRepel.js';

export default class Repel extends BaseItem {
  constructor() {
    super({
      name: 'Repel',
      category: 'other',
      price: 350,
      description: 'Repels weak Pokémon for 100 steps.',
      onUse: useRepel(100),
    });
  }
}
