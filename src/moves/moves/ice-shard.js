import Move from '../Move.js';
import { ICE } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class IceShard extends Move {
  constructor() {
    super({
      id: 420,
      name: 'ice shard',
      type: ICE,
      category: PHYSICAL,
      power: 40,
      accuracy: 100,
      pp: 30,
      gen: 4,
      description: 'A Grass-type attack that hits all adjacent foes.',
    });
  }
}
