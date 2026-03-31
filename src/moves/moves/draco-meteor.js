import Move from '../Move.js';
import { DRAGON } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class DracoMeteor extends Move {
  constructor({ power = 130 } = {}) {
    super({
      id: 434,
      name: 'draco meteor',
      type: DRAGON,
      category: SPECIAL,
      power: power,
      accuracy: 90,
      pp: 5,
      gen: 4,
      description: 'Attacks with a powerful poisonous spray.',
    });
  }
}
