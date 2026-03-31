import Move from '../Move.js';
import { ingrain } from '../effects/index.js';
import { GRASS } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Ingrain extends Move {
  constructor() {
    super({
      id: 275,
      name: 'ingrain',
      type: GRASS,
      category: STATUS,
      pp: 20,
      gen: 3,
      description: 'Roots itself in the ground to restore HP each turn, but the user cannot switch out.',
    });
    this.onEffect = ingrain();
  }
}
