import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class MachPunch extends Move {
  constructor() {
    super({
      id: 183,
      name: 'mach punch',
      type: FIGHTING,
      category: PHYSICAL,
      power: 40,
      accuracy: 100,
      pp: 30,
      gen: 2,
      priority: 1,
      description: 'Throws a fast punch before the foe can move. Priority +1.',
    });
  }
}
