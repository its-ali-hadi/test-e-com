import { defineStore } from 'pinia';

export interface CartItem {
    id: number;
    name: string;
    price: number;
    image: string;
    quantity: number;
    size?: string;
    color?: string;
}

export const useCartStore = defineStore('cart', {
    state: () => ({
        items: JSON.parse(localStorage.getItem('cartItems') || '[]') as CartItem[],
    }),
    getters: {
        count: (state) => state.items.reduce((acc, item) => acc + item.quantity, 0),
        subtotal: (state) => state.items.reduce((acc, item) => acc + item.price * item.quantity, 0),
        total(): number {
            return this.subtotal;
        },
    },
    actions: {
        addItem(product: any, quantity = 1, options: any = {}) {
            const existingItem = this.items.find(
                (item) => item.id === product.id && item.size === options.size && item.color === options.color
            );

            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                this.items.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity,
                    ...options,
                });
            }
            this.saveCart();
        },
        removeItem(itemId: number) {
            this.items = this.items.filter((item) => item.id !== itemId);
            this.saveCart();
        },
        updateQuantity(itemId: number, quantity: number) {
            const item = this.items.find((i) => i.id === itemId);
            if (item) {
                item.quantity = quantity;
                if (item.quantity <= 0) this.removeItem(itemId);
            }
            this.saveCart();
        },
        clearCart() {
            this.items = [];
            this.saveCart();
        },
        saveCart() {
            localStorage.setItem('cartItems', JSON.stringify(this.items));
        },
    },
});
