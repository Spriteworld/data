import BaseItem from './BaseItem.js';

export default class SodaPop extends BaseItem {
  constructor() {
    super({
      name: 'Soda Pop',
      category: 'medicine',
      battleUsage: 'medicine',
      price: 300,
      description: 'Restores 60 HP to a Pokémon.',
      onUse: (target, action) => {
        if (target.currentHp <= 0) {
          return { message: `${target.getName()} has fainted and cannot be healed.` };
        }
        if (target.currentHp === target.maxHp) {
          return { message: `${target.getName()}'s HP is already full.` };
        }
        const restoredHp = Math.min(60, target.maxHp - target.currentHp);
        target.currentHp += restoredHp;
        return {
          player:     action.player.getName(),
          restoredHp,
          currentHp:  target.currentHp,
          message:    `${action.player.getName()} used Soda Pop, restored ${restoredHp} HP to ${target.getName()}.`,
        };
      },
    });
  }
}
