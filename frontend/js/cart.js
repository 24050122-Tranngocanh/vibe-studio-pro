const CartStore = {
  KEY: 'vibe_studio_cart',

  getItems() {
    try {
      return JSON.parse(localStorage.getItem(this.KEY)) || [];
    } catch {
      return [];
    }
  },

  saveItems(items) {
    localStorage.setItem(this.KEY, JSON.stringify(items));
    this.updateBadge();
  },

  addItem(product, size, quantity = 1) {
    const items = this.getItems();
    const existing = items.find((i) => i.id === product.id && i.size === size);
    if (existing) {
      existing.quantity += quantity;
    } else {
      items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image_url: product.image_url,
        size,
        quantity
      });
    }
    this.saveItems(items);
  },

  updateQuantity(index, delta) {
    const items = this.getItems();
    if (!items[index]) return;
    items[index].quantity += delta;
    if (items[index].quantity <= 0) {
      items.splice(index, 1);
    }
    this.saveItems(items);
  },

  clear() {
    localStorage.removeItem(this.KEY);
    this.updateBadge();
  },

  getTotalCount() {
    return this.getItems().reduce((sum, item) => sum + item.quantity, 0);
  },

  getSubtotal() {
    return this.getItems().reduce((sum, item) => sum + item.price * item.quantity, 0);
  },

  updateBadge() {
    const badges = document.querySelectorAll('.cart-badge');
    const count = this.getTotalCount();
    badges.forEach((b) => {
      b.innerText = count;
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  CartStore.updateBadge();
});
