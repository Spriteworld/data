import Move from '../Move.js';
import { ICE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Glaciate extends Move {
  constructor() {
    super({
      id: 549,
      name: 'glaciate',
      type: ICE,
      category: SPECIAL,
      power: 65,
      accuracy: 95,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful air slash. May cause flinching.',
    });
  }
}
