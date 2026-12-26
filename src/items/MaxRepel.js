import BaseItem from './BaseItem.js';
import { useRepel } from './useRepel.js';

export default class MaxRepel extends BaseItem {
  constructor() {
    super({
      name: 'Max Repel',
      category: 'other',
      price: 700,
      description: 'Repels weak Pokémon for 250 steps.',
      onUse: useRepel(250),
    });
  }
}
