import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class AquaJet extends Move {
  constructor() {
    super({
      id: 453,
      name: 'aqua jet',
      type: WATER,
      category: PHYSICAL,
      power: 40,
      accuracy: 100,
      pp: 20,
      gen: 4,
      description: 'Attacks with sharp, fiery fangs. May burn or flinch.',
    });
  }
}
