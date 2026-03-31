import Move from '../Move.js';
import { POISON } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class PoisonTail extends Move {
  constructor() {
    super({
      id: 342,
      name: 'poison tail',
      type: POISON,
      category: PHYSICAL,
      power: 50,
      accuracy: 100,
      pp: 25,
      gen: 3,
      description: 'Strikes with a poison-tipped tail. High critical-hit ratio. May badly poison.',
    });
  }
}
