import Move from '../Move.js';
import { recoil } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class DoubleEdge extends Move {
  constructor({ power = 120 } = {}) {
    super({
      id: 38,
      name: 'double-edge',
      type: NORMAL,
      category: PHYSICAL,
      power: power,
      accuracy: 100,
      pp: 15,
      gen: 1,
      description: 'A life-risking tackle that also damages the user.',
    });
    this.onEffect = recoil(1 / 3);
  }
}
