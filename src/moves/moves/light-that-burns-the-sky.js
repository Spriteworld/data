import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class LightThatBurnsTheSky extends Move {
  constructor() {
    super({
      id: 723,
      name: 'light that burns the sky',
      type: PSYCHIC,
      category: SPECIAL,
      power: 200,
      pp: 1,
      gen: 7,
    });
  }
}
