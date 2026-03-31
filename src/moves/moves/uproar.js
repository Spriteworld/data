import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';
import { uproarEffect } from '../effects/index.js';

export default class Uproar extends Move {
  constructor({ category = SPECIAL, power = 90 } = {}) {
    super({
      id: 253,
      name: 'uproar',
      type: NORMAL,
      category: category,
      power: power,
      accuracy: 100,
      pp: 10,
      gen: 3,
      description: 'Causes an uproar for 2–5 turns that prevents all Pokémon from sleeping.',
    });
    this.onEffect = uproarEffect();
  }
}
