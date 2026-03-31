import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class FlareBlitz extends Move {
  constructor() {
    super({
      id: 394,
      name: 'flare blitz',
      type: FIRE,
      category: PHYSICAL,
      power: 120,
      accuracy: 100,
      pp: 15,
      gen: 4,
      description: 'Slashes with Poison-type claws. May also poison the foe.',
    });
  }
}
