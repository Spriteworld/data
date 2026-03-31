import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Psystrike extends Move {
  constructor() {
    super({
      id: 540,
      name: 'psystrike',
      type: PSYCHIC,
      category: SPECIAL,
      power: 100,
      accuracy: 100,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful heavy slam. More damage against lighter foes.',
    });
  }
}
