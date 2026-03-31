import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class VineWhip extends Move {
  constructor({ pp = 25, power = 45, category = PHYSICAL } = {}) {
    super({
      id: 22,
      name: 'vine whip',
      type: GRASS,
      category: category,
      power: power,
      accuracy: 100,
      pp: pp,
      gen: 1,
      description: 'Strikes the foe with slender, whiplike vines.',
    });
  }
}
