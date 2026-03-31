import Move from '../Move.js';
import { GROUND } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class MudBomb extends Move {
  constructor() {
    super({
      id: 426,
      name: 'mud bomb',
      type: GROUND,
      category: SPECIAL,
      power: 65,
      accuracy: 85,
      pp: 10,
      gen: 4,
      description: 'Attacks the foe with a powerful ghost-type sneak attack.',
    });
  }
}
