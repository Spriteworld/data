import Move from '../Move.js';
import { DRAGON } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class SpacialRend extends Move {
  constructor() {
    super({
      id: 460,
      name: 'spacial rend',
      type: DRAGON,
      category: SPECIAL,
      power: 100,
      accuracy: 95,
      pp: 5,
      gen: 4,
      description: 'Places sharp rocks around the foe\'s side of the field that damage Pokémon switching in.',
    });
  }
}
