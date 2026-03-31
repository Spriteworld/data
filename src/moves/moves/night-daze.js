import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class NightDaze extends Move {
  constructor() {
    super({
      id: 539,
      name: 'night daze',
      type: DARK,
      category: SPECIAL,
      power: 85,
      accuracy: 95,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful quiver dance. Raises Sp. Atk, Sp. Def, Speed.',
    });
  }
}
