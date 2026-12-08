import BaseItem from './BaseItem.js';
import { cureStatus, targetHasStatus } from './itemStatus.js';

export default class Antidote extends BaseItem {
  constructor() {
    super({
      name: 'Antidote',
      category: 'medicine',
      battleUsage: 'medicine',
      price: 100,
      description: 'Cures a poisoned Pokémon.',
      onUse: (target, action) => {
        if (!targetHasStatus(target, ['POISON'])) {
          return { message: `It won't have any effect.` };
        }
        cureStatus(target, ['POISON']);
        return {
          player:  action.player.getName(),
          message: `${target.getName()} was cured of its poisoning!`,
        };
      },
    });
  }
}
