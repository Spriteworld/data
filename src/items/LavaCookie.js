import BaseItem from './BaseItem.js';
import { cureStatus, targetHasStatus } from './itemStatus.js';

export default class LavaCookie extends BaseItem {
  constructor() {
    super({
      name: 'Lava Cookie',
      category: 'medicine',
      battleUsage: 'medicine',
      price: 200,
      description: 'A local specialty from Lavaridge. Cures all status problems.',
      onUse: (target, action) => {
        if (!targetHasStatus(target)) {
          return { message: `It won't have any effect.` };
        }
        cureStatus(target);
        return {
          player:  action.player.getName(),
          message: `${target.getName()} became healthy!`,
        };
      },
    });
  }
}
