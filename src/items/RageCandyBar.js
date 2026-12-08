import BaseItem from './BaseItem.js';

export default class RageCandyBar extends BaseItem {
  constructor() {
    super({
      id: 'rage_candy_bar',
      name: 'RageCandyBar',
      category: 'medicine',
      battleUsage: 'medicine',
      price: 300,
      description: 'A famous candy bar in Mahogany Town. Restores 20 HP.',
      onUse: (target, action) => {
        if (target.currentHp <= 0) {
          return { message: `${target.getName()} has fainted and cannot be healed.` };
        }
        if (target.currentHp === target.maxHp) {
          return { message: `${target.getName()}'s HP is already full.` };
        }
        const restoredHp = Math.min(20, target.maxHp - target.currentHp);
        target.currentHp += restoredHp;
        return {
          player:     action.player.getName(),
          restoredHp,
          currentHp:  target.currentHp,
          message:    `${action.player.getName()} used RageCandyBar, restored ${restoredHp} HP to ${target.getName()}.`,
        };
      },
    });
  }
}
