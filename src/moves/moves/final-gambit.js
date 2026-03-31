import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class FinalGambit extends Move {
  constructor() {
    super({
      id: 515,
      name: 'final gambit',
      type: FIGHTING,
      category: SPECIAL,
      accuracy: 100,
      pp: 5,
      gen: 5,
      description: 'Attacks with a powerful dark void.',
    });
  }
}
