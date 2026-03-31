import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';
import { forceSwitchEffect } from '../effects/index.js';

export default class Whirlwind extends Move {
  constructor({ accuracy = null } = {}) {
    super({
      id: 18,
      name: 'whirlwind',
      type: NORMAL,
      category: STATUS,
      pp: 20,
      gen: 1,
      description: 'Blows the foe away to end the battle. Fails in Trainer battles.',
    });
    this.onEffect = forceSwitchEffect();
  }
}
