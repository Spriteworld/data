import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Telekinesis extends Move {
  constructor() {
    super({
      id: 477,
      name: 'telekinesis',
      type: PSYCHIC,
      category: STATUS,
      pp: 15,
      gen: 5,
      description: 'Attacks with a powerful shadow claw. High critical-hit ratio.',
    });
  }
}
