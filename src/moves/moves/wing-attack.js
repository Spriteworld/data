import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class WingAttack extends Move {
  constructor({ power = 60 } = {}) {
    super({
      id: 17,
      name: 'wing attack',
      type: FLYING,
      category: PHYSICAL,
      power: power,
      accuracy: 100,
      pp: 35,
      gen: 1,
      description: 'Strikes the foe with wings spread wide.',
    });
  }
}
