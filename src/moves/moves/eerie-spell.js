import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class EerieSpell extends Move {
  constructor() {
    super({
      id: 826,
      name: 'eerie spell',
      type: PSYCHIC,
      category: SPECIAL,
      power: 80,
      accuracy: 100,
      pp: 5,
      gen: 8,
      description: 'Attacks with a powerful wicked torque. May put the foe to sleep.',
    });
  }
}
