import Move from '../Move.js';
import { GHOST } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class ShadowBone extends Move {
  constructor() {
    super({
      id: 708,
      name: 'shadow bone',
      type: GHOST,
      category: PHYSICAL,
      power: 85,
      accuracy: 100,
      pp: 10,
      gen: 7,
    });
  }
}
