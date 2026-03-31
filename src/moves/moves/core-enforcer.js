import Move from '../Move.js';
import { DRAGON } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class CoreEnforcer extends Move {
  constructor() {
    super({
      id: 687,
      name: 'core enforcer',
      type: DRAGON,
      category: SPECIAL,
      power: 100,
      accuracy: 100,
      pp: 10,
      gen: 7,
    });
  }
}
