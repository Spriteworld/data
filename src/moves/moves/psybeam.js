import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Psybeam extends Move {
  constructor() {
    super({
      id: 60,
      name: 'psybeam',
      type: PSYCHIC,
      category: SPECIAL,
      power: 65,
      accuracy: 100,
      pp: 20,
      gen: 1,
      description: 'Fires a peculiar ray of light. May cause confusion.',
    });
  }
}
