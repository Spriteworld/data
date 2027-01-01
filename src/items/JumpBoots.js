import BaseItem from './BaseItem.js';

export default class JumpBoots extends BaseItem {
  constructor() {
    super({
      name: 'Jump Boots',
      category: 'key',
      description: 'Boots with springs in the soles. With them, you can jump up ledges.',
      // Having them is enough: walking into a ledge from below jumps it. Using them says so.
      onUse: (field) => (field.jumpUpLedgesOn
        ? 'The JUMP BOOTS are on your feet.\nWalk into a ledge from below\nto jump up it.'
        : false),
    });
  }
}
