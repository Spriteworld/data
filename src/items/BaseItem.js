export default class BaseItem {
  constructor({
    name,
    description,
    category = 'other',
    price = 0,
    onUse,
  }) {
    this.name        = name;
    this.description = description;
    this.category    = category;
    this.price       = price;
    this.onUse       = onUse;
  }

  /**
   * Returns the item's name.
   * @returns {string} The item name.
   */
  getName() {
    return this.name;
  }

  /**
   * Returns the item's category.
   * @returns {string} The item category.
   */
  getCategory() {
    return this.category;
  }

  use(target) {
    if (typeof this.onUse === 'function') {
      return this.onUse(target);
    } else {
      console.warn(`Item ${this.name} does not have a use function defined.`);
      return null;
    }
  }
}
