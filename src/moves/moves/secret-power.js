import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SecretPower extends Move {
  constructor() {
    super({
      id: 290,
      name: 'secret power',
      type: NORMAL,
      category: PHYSICAL,
      power: 70,
      accuracy: 100,
      pp: 20,
      gen: 3,
      description: 'An attack whose effects change depending on the location.',
    });
  }
}
