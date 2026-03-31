import Move from '../Move.js';
import { GHOST } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class ShadowPunch extends Move {
  constructor() {
    super({
      id: 325,
      name: 'shadow punch',
      type: GHOST,
      category: PHYSICAL,
      power: 60,
      pp: 20,
      gen: 3,
      description: 'Throws a punch from the shadows that never misses.',
    });
  }
}
