import Move from '../Move.js';
import { ICE } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class TripleAxel extends Move {
  constructor() {
    super({
      id: 813,
      name: 'triple axel',
      type: ICE,
      category: PHYSICAL,
      power: 20,
      accuracy: 90,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful ceaseless edge. Sets up Spikes.',
    });
  }
}
