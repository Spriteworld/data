import Move from '../Move.js';
import { endeavor } from '../overrides/index.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Endeavor extends Move {
  constructor() {
    super({
      id: 283,
      name: 'endeavor',
      type: NORMAL,
      category: PHYSICAL,
      accuracy: 100,
      pp: 5,
      gen: 3,
      description: 'Lowers the foe\'s HP until it equals the user\'s current HP.',
    });
    this.onAttack = endeavor();
  }
}
