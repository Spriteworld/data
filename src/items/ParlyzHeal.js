import BaseItem from './BaseItem.js';
import { cureStatus, targetHasStatus } from './itemStatus.js';

export default class ParlyzHeal extends BaseItem {
  constructor() {
    super({
      name: 'Parlyz Heal',
      category: 'medicine',
      battleUsage: 'medicine',
      price: 200,
      description: 'Cures a paralyzed Pokémon.',
      onUse: (target, action) => {
        if (!targetHasStatus(target, ['PARALYZE'])) {
          return { message: `It won't have any effect.` };
        }
        cureStatus(target, ['PARALYZE']);
        return {
          player:  action.player.getName(),
          message: `${target.getName()} was cured of paralysis!`,
        };
      },
    });
  }
}
