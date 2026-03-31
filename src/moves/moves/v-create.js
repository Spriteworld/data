import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class VCreate extends Move {
  constructor() {
    super({
      id: 557,
      name: 'v-create',
      type: FIRE,
      category: PHYSICAL,
      power: 180,
      accuracy: 95,
      pp: 5,
      gen: 5,
      description: 'Attacks with a powerful focus blast.',
    });
  }
}
