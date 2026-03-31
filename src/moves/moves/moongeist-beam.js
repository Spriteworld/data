import Move from '../Move.js';
import { GHOST } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class MoongeistBeam extends Move {
  constructor() {
    super({
      id: 714,
      name: 'moongeist beam',
      type: GHOST,
      category: SPECIAL,
      power: 100,
      accuracy: 100,
      pp: 5,
      gen: 7,
    });
  }
}
