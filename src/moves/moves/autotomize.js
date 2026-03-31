import Move from '../Move.js';
import { STEEL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Autotomize extends Move {
  constructor() {
    super({
      id: 475,
      name: 'autotomize',
      type: STEEL,
      category: STATUS,
      pp: 15,
      gen: 5,
      description: 'Attacks with a powerful leaf storm. Sharply lowers Sp. Atk.',
    });
  }
}
