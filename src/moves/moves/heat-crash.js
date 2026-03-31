import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class HeatCrash extends Move {
  constructor() {
    super({
      id: 535,
      name: 'heat crash',
      type: FIRE,
      category: PHYSICAL,
      accuracy: 100,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful smack down. Knocks the foe out of the air.',
    });
  }
}
