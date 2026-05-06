import BaseItem from './BaseItem.js';

export default class LavaCookie extends BaseItem {
  constructor() {
    super({
      name: 'Lava Cookie',
      category: 'medicine',
      price: 200,
      description: 'A local specialty from Lavaridge. Cures all status problems.',
      onUse: (target, action) => {
        if (!target.status) {
          return { message: `It won't have any effect.` };
        }
        target.status = null;
        return {
          player:  action.player.getName(),
          message: `${target.getName()} became healthy!`,
        };
      },
    });
  }
}
