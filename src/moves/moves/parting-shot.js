import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class PartingShot extends Move {
  constructor() {
    super({
      id: 575,
      name: 'parting shot',
      type: DARK,
      category: STATUS,
      accuracy: 100,
      pp: 20,
      gen: 6,
      description: 'Attacks with a powerful misty terrain. Prevents status conditions.',
    });
  }
}
