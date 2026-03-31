import Move from '../Move.js';
import { flinch } from '../effects/index.js';
import { DARK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Bite extends Move {
  constructor({ type = DARK, category = PHYSICAL } = {}) {
    super({
      id: 44,
      name: 'bite',
      type: type,
      category: category,
      power: 60,
      accuracy: 100,
      pp: 25,
      gen: 1,
      description: 'Bites with sharp teeth. May cause flinching.',
    });
    this.onEffect = flinch(30);
  }
}
