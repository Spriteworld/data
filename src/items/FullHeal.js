import BaseItem from './BaseItem.js';

export default class FullHeal extends BaseItem {
  constructor() {
    super({
      name: 'Full Heal',
      category: 'medicine',
      price: 600,
      description: 'Cures all status problems.',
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
