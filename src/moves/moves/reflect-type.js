import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class ReflectType extends Move {
  constructor() {
    super({
      id: 513,
      name: 'reflect type',
      type: NORMAL,
      category: STATUS,
      pp: 15,
      gen: 5,
      description: 'Attacks with a powerful beak blast.',
    });
  }
}
