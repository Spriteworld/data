import Move from '../Move.js';
import { POISON } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class AcidSpray extends Move {
  constructor() {
    super({
      id: 491,
      name: 'acid spray',
      type: POISON,
      category: SPECIAL,
      power: 40,
      accuracy: 100,
      pp: 20,
      gen: 5,
      description: 'Attacks with a powerful secret sword.',
    });
  }
}
