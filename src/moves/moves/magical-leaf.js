import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class MagicalLeaf extends Move {
  constructor() {
    super({
      id: 345,
      name: 'magical leaf',
      type: GRASS,
      category: SPECIAL,
      power: 60,
      pp: 20,
      gen: 3,
      description: 'Attacks with a barrage of razor-sharp leaves that always hits.',
    });
  }
}
