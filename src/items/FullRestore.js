import BaseItem from './BaseItem.js';
import { cureStatus, targetHasStatus } from './itemStatus.js';

/** Fully restores HP and cures status conditions. */
export default class FullRestore extends BaseItem {
  constructor() {
    super({
      name: 'Full Restore',
      category: 'medicine',
      battleUsage: 'medicine',
      price: 3000,
      description: 'Fully restores the HP of a Pokémon and heals any status conditions.',
      onUse: (target, action) => {
        if (target.currentHp <= 0) {
          return { message: `${target.getName()} has fainted and cannot be restored.` };
        }

        const restoredHp = target.maxHp - target.currentHp;
        target.currentHp = target.maxHp;

        if (targetHasStatus(target)) cureStatus(target);

        const hpMsg = restoredHp > 0
          ? `, restored ${restoredHp} HP`
          : '';

        return {
          player:     action.player.getName(),
          restoredHp,
          currentHp:  target.currentHp,
          message:    `${action.player.getName()} used Full Restore on ${target.getName()}${hpMsg}!`,
        };
      },
    });
  }
}
