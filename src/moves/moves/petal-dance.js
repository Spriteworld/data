import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';
import { rampage } from '../effects/index.js';

export default class PetalDance extends Move {
  constructor({ pp = 10, power = 120 } = {}) {
    super({
      id: 80,
      name: 'petal dance',
      type: GRASS,
      category: SPECIAL,
      power: power,
      accuracy: 100,
      pp: pp,
      gen: 1,
      description: 'Attacks with a flurry of petals for 2–3 turns, then confuses the user.',
    });
    this.onEffect = rampage();
  }
}
