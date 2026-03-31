import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class IonDeluge extends Move {
  constructor() {
    super({
      id: 569,
      name: 'ion deluge',
      type: ELECTRIC,
      category: STATUS,
      pp: 25,
      gen: 6,
      description: 'Attacks with a powerful parting shot. Lowers Attack and Sp. Atk then switches.',
    });
  }
}
