import Move from '../Move.js';
import { ROCK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class RockWrecker extends Move {
  constructor() {
    super({
      id: 439,
      name: 'rock wrecker',
      type: ROCK,
      category: PHYSICAL,
      power: 150,
      accuracy: 90,
      pp: 5,
      gen: 4,
      description: 'Mimics the target\'s last used move with greater power.',
    });
  }
}
