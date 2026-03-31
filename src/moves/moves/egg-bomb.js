import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class EggBomb extends Move {
  constructor() {
    super({
      id: 121,
      name: 'egg bomb',
      type: NORMAL,
      category: PHYSICAL,
      power: 100,
      accuracy: 75,
      pp: 10,
      gen: 1,
      description: 'Hurls a large egg at the foe to inflict damage.',
    });
  }
}
