import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class VacuumWave extends Move {
  constructor() {
    super({
      id: 410,
      name: 'vacuum wave',
      type: FIGHTING,
      category: SPECIAL,
      power: 40,
      accuracy: 100,
      pp: 30,
      gen: 4,
      description: 'Attacks with an incredibly powerful rock-type body slam.',
    });
  }
}
