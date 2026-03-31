import Move from '../Move.js';
import { ROCK } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';
import { stealthRock as stealthRockEffect } from '../effects/index.js';

export default class StealthRock extends Move {
  constructor() {
    super({
      id: 446,
      name: 'stealth rock',
      type: ROCK,
      category: STATUS,
      pp: 20,
      gen: 4,
      description: 'Restores a small amount of the user\'s HP.',
    });
    this.onEffect = stealthRockEffect();
  }
}
