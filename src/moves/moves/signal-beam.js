import Move from '../Move.js';
import { BUG } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class SignalBeam extends Move {
  constructor({ category = SPECIAL } = {}) {
    super({
      id: 324,
      name: 'signal beam',
      type: BUG,
      category: category,
      power: 75,
      accuracy: 100,
      pp: 15,
      gen: 3,
      description: 'Attacks with a sinister beam of light. May cause confusion.',
    });
  }
}
