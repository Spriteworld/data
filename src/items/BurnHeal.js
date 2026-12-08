import BaseItem from './BaseItem.js';
import { cureStatus, targetHasStatus } from './itemStatus.js';

export default class BurnHeal extends BaseItem {
  constructor() {
    super({
      name: 'Burn Heal',
      category: 'medicine',
      battleUsage: 'medicine',
      price: 250,
      description: 'Cures a burned Pokémon.',
      onUse: (target, action) => {
        if (!targetHasStatus(target, ['BURN'])) {
          return { message: `It won't have any effect.` };
        }
        cureStatus(target, ['BURN']);
        return {
          player:  action.player.getName(),
          message: `${target.getName()} was cured of its burn!`,
        };
      },
    });
  }
}
