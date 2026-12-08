import BaseItem from './BaseItem.js';

export default class Potion extends BaseItem {
  constructor() {
    super({
      name: 'Potion',
      category: 'medicine',
      battleUsage: 'medicine',
      price: 300,
      description: 'Restores 20 HP to a Pokémon.',
      onUse: (target, action) => {
        if (target.currentHp <= 0) {
          return { message: `${target.getName()} has fainted and cannot be healed.` };
        }
        if (target.currentHp >= target.maxHp) {
          return { message: `${target.getName()}'s HP is already full.` };
        }

        let restoredHp = Math.min(20, target.maxHp - target.currentHp);
        target.currentHp += restoredHp;

        let player = action.player.getName();
        let beforeHP = target.currentHp - restoredHp;
        let currentHP = target.currentHp;
        let itemName = this.name;

        return {
          player: player,
          restoredHp: restoredHp,
          currentHp: currentHP,
          message: `${player} used ${itemName}, restored ${restoredHp} HP to ${target.getName()}.`
        };
      }
    });

    return this;
  }
}
