import Move from '../Move.js';
import { recoil } from '../effects/index.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Submission extends Move {
  constructor({ pp = 20 } = {}) {
    super({
      id: 66,
      name: 'submission',
      type: FIGHTING,
      category: PHYSICAL,
      power: 80,
      accuracy: 80,
      pp: pp,
      gen: 1,
      description: 'Hurls the foe in a reckless body slam. Hurts the user too.',
    });
    this.onEffect = recoil(1 / 4);
  }
}
