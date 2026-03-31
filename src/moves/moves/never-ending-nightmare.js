import Move from '../Move.js';
import { GHOST } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class NeverEndingNightmare extends Move {
  constructor() {
    super({
      id: 637,
      name: 'never-ending nightmare',
      type: GHOST,
      category: SPECIAL,
      pp: 1,
      gen: 7,
    });
  }
}
