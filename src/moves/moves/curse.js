import Move from '../Move.js';
import { curseEffect } from '../effects/index.js';
import { GHOST } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Curse extends Move {
  constructor() {
    super({
      id: 174,
      name: 'curse',
      type: GHOST,
      category: STATUS,
      pp: 10,
      gen: 2,
      description: 'A move that works differently depending on whether the user is a Ghost type.',
    });
    this.onEffect = curseEffect();
  }
}
