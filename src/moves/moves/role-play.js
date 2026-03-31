import Move from '../Move.js';
import { rolePlayEffect } from '../effects/index.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class RolePlay extends Move {
  constructor() {
    super({
      id: 272,
      name: 'role play',
      type: PSYCHIC,
      category: STATUS,
      pp: 10,
      gen: 3,
      description: 'Temporarily copies the foe\'s Ability.',
    });
    this.onEffect = rolePlayEffect();
  }
}
