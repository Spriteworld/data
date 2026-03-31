import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class StoredPower extends Move {
  constructor() {
    super({
      id: 500,
      name: 'stored power',
      type: PSYCHIC,
      category: SPECIAL,
      power: 20,
      accuracy: 100,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful relic song. May put the foe to sleep.',
    });
  }
}
