import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class LavaPlume extends Move {
  constructor() {
    super({
      id: 436,
      name: 'lava plume',
      type: FIRE,
      category: SPECIAL,
      power: 80,
      accuracy: 100,
      pp: 15,
      gen: 4,
      description: 'Attacks with a powerful metal body slam.',
    });
  }
}
