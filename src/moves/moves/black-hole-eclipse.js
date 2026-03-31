import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class BlackHoleEclipse extends Move {
  constructor() {
    super({
      id: 655,
      name: 'black hole eclipse',
      type: DARK,
      category: SPECIAL,
      pp: 1,
      gen: 7,
    });
  }
}
