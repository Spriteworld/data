import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class RockClimb extends Move {
  constructor() {
    super({
      id: 431,
      name: 'rock climb',
      type: NORMAL,
      category: PHYSICAL,
      power: 90,
      accuracy: 85,
      pp: 20,
      gen: 4,
      description: 'Attacks with a twisting movement. May lower the foe\'s Sp. Def.',
    });
  }
}
