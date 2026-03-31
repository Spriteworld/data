import Move from '../Move.js';
import { flinch } from '../effects/index.js';
import { PSYCHIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Extrasensory extends Move {
  constructor({ pp = 20 } = {}) {
    super({
      id: 326,
      name: 'extrasensory',
      type: PSYCHIC,
      category: SPECIAL,
      power: 80,
      accuracy: 100,
      pp: pp,
      gen: 3,
      description: 'Attacks with an eerie power. May cause flinching.',
    });
    this.onEffect = flinch(10);
  }
}
