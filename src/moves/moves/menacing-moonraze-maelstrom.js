import Move from '../Move.js';
import { GHOST } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class MenacingMoonrazeMaelstrom extends Move {
  constructor() {
    super({
      id: 725,
      name: 'menacing moonraze maelstrom',
      type: GHOST,
      category: SPECIAL,
      power: 200,
      pp: 1,
      gen: 7,
    });
  }
}
