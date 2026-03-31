import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';
import { forceSwitchEffect } from '../effects/index.js';

export default class Roar extends Move {
  constructor({ accuracy = null } = {}) {
    super({
      id: 46,
      name: 'roar',
      type: NORMAL,
      category: STATUS,
      pp: 20,
      gen: 1,
      description: 'Frightens the foe into fleeing. Ends wild battles. Fails on Trainers.',
    });
    this.onEffect = forceSwitchEffect();
  }
}
