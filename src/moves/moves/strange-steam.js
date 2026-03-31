import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class StrangeSteam extends Move {
  constructor() {
    super({
      id: 790,
      name: 'strange steam',
      type: FAIRY,
      category: SPECIAL,
      power: 90,
      accuracy: 95,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful fiery wrath. May cause flinching.',
    });
  }
}
