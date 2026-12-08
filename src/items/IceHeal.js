import BaseItem from './BaseItem.js';
import { cureStatus, targetHasStatus } from './itemStatus.js';

export default class IceHeal extends BaseItem {
  constructor() {
    super({
      name: 'Ice Heal',
      category: 'medicine',
      battleUsage: 'medicine',
      price: 250,
      description: 'Cures a frozen Pokémon.',
      onUse: (target, action) => {
        if (!targetHasStatus(target, ['FREEZE'])) {
          return { message: `It won't have any effect.` };
        }
        cureStatus(target, ['FREEZE']);
        return {
          player:  action.player.getName(),
          message: `${target.getName()} was thawed out!`,
        };
      },
    });
  }
}
