import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class PsychoCut extends Move {
  constructor() {
    super({
      id: 427,
      name: 'psycho cut',
      type: PSYCHIC,
      category: PHYSICAL,
      power: 70,
      accuracy: 100,
      pp: 20,
      gen: 4,
      description: 'Attacks with a powerful Dragon Pulse variant.',
    });
  }
}
