import Move from '../Move.js';
import { psywave } from '../overrides/index.js';
import { PSYCHIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Psywave extends Move {
  constructor({ accuracy = 100 } = {}) {
    super({
      id: 149,
      name: 'psywave',
      type: PSYCHIC,
      category: SPECIAL,
      accuracy: accuracy,
      pp: 15,
      gen: 1,
      description: 'Emits a peculiar psychic wave of unpredictable intensity.',
    });
    this.onAttack = psywave().bind(this);
  }
}
