import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class WaterGun extends Move {
  constructor() {
    super({
      id: 55,
      name: 'water gun',
      type: WATER,
      category: SPECIAL,
      power: 40,
      accuracy: 100,
      pp: 25,
      gen: 1,
      description: 'Squirts water at the foe to inflict damage.',
    });
  }
}
