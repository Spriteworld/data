import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class PsychicFangs extends Move {
  constructor() {
    super({
      id: 706,
      name: 'psychic fangs',
      type: PSYCHIC,
      category: PHYSICAL,
      power: 85,
      accuracy: 100,
      pp: 10,
      gen: 7,
    });
  }
}
