import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class ZenHeadbutt extends Move {
  constructor() {
    super({
      id: 428,
      name: 'zen headbutt',
      type: PSYCHIC,
      category: PHYSICAL,
      power: 80,
      accuracy: 90,
      pp: 15,
      gen: 4,
      description: 'Attacks with a powerful Night-type slash. High critical-hit ratio.',
    });
  }
}
