import { defineStore } from 'pinia';
// import api from '@/services/api';

export const useProductsStore = defineStore('products', {
    state: () => ({
        products: [] as any[],
        currentProduct: null as any | null,
        loading: false,
        error: null as string | null,
    }),
    actions: {
        async fetchProducts(_params: any = {}) {
            this.loading = true;
            try {
                // Mock data
                // const response = await api.get('/products', { params });
                // this.products = response.data;

                // Mocking
                await new Promise(resolve => setTimeout(resolve, 500));
                this.products = Array.from({ length: 12 }).map((_, i) => ({
                    id: i + 1,
                    name: `Product ${i + 1}`,
                    price: 100 + i * 10,
                    image: 'https://placehold.co/300x400',
                    rating: 4.5,
                    category: i % 2 === 0 ? 'Men' : 'Women'
                }));
            } catch (err: any) {
                this.error = err.message;
            } finally {
                this.loading = false;
            }
        },
        async fetchProduct(id: number) {
            this.loading = true;
            try {
                await new Promise(resolve => setTimeout(resolve, 500));
                this.currentProduct = {
                    id,
                    name: `Product ${id}`,
                    price: 150,
                    description: 'This is a great product.',
                    image: 'https://placehold.co/400x500',
                    images: ['https://placehold.co/400x500', 'https://placehold.co/400x500'],
                    rating: 4.8,
                    sizes: ['S', 'M', 'L'],
                    colors: ['Black', 'White']
                };
            } catch (err: any) {
                this.error = err.message;
            } finally {
                this.loading = false;
            }
        }
    },
});
