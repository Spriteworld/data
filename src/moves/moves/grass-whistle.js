import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class GrassWhistle extends Move {
  constructor() {
    super({
      id: 320,
      name: 'grass whistle',
      type: GRASS,
      category: STATUS,
      accuracy: 55,
      pp: 15,
      gen: 3,
      description: 'Plays a melody that puts the foe to sleep.',
    });
  }
}
