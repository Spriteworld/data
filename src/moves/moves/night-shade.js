import Move from '../Move.js';
import { levelDamage } from '../overrides/index.js';
import { GHOST } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class NightShade extends Move {
  constructor({ category = SPECIAL } = {}) {
    super({
      id: 101,
      name: 'night shade',
      type: GHOST,
      category: category,
      accuracy: 100,
      pp: 15,
      gen: 1,
      description: 'Inflicts damage equal to the user\'s current level.',
    });
    this.onAttack = levelDamage();
  }
}
