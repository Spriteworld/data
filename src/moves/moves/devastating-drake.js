import Move from '../Move.js';
import { DRAGON } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class DevastatingDrake extends Move {
  constructor() {
    super({
      id: 653,
      name: 'devastating drake',
      type: DRAGON,
      category: SPECIAL,
      pp: 1,
      gen: 7,
    });
  }
}
