import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class DisarmingVoice extends Move {
  constructor() {
    super({
      id: 574,
      name: 'disarming voice',
      type: FAIRY,
      category: SPECIAL,
      power: 40,
      pp: 15,
      gen: 6,
      description: 'Attacks with a powerful grassy terrain. Boosts Grass moves.',
    });
  }
}
