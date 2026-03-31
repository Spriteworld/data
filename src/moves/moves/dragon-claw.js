import Move from '../Move.js';
import { DRAGON } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class DragonClaw extends Move {
  constructor({ category = PHYSICAL } = {}) {
    super({
      id: 337,
      name: 'dragon claw',
      type: DRAGON,
      category: category,
      power: 80,
      accuracy: 100,
      pp: 15,
      gen: 3,
      description: 'Slashes the foe with sharp dragon claws.',
    });
  }
}
