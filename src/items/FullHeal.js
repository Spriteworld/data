import BaseItem from './BaseItem.js';
import { cureStatus, targetHasStatus } from './itemStatus.js';

export default class FullHeal extends BaseItem {
  constructor() {
    super({
      name: 'Full Heal',
      category: 'medicine',
      battleUsage: 'medicine',
      price: 600,
      description: 'Cures all status problems.',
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
