import Move from '../Move.js';
import { GROUND } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Earthquake extends Move {
  constructor() {
    super({
      id: 89,
      name: 'earthquake',
      type: GROUND,
      category: PHYSICAL,
      power: 100,
      accuracy: 100,
      pp: 10,
      gen: 1,
      description: 'A powerful seismic attack that hits everything in the area.',
    });
  }
}
