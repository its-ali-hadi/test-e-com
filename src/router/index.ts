import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'Home',
            component: () => import('@/views/HomeView.vue'),
        },
        {
            path: '/products',
            name: 'Products',
            component: () => import('@/views/ProductsView.vue'),
        },
        {
            path: '/product/:id',
            name: 'ProductDetail',
            component: () => import('@/views/ProductDetailView.vue'),
        },
        {
            path: '/cart',
            name: 'Cart',
            component: () => import('@/views/CartView.vue'),
        },
        {
            path: '/auth/login',
            name: 'Login',
            component: () => import('@/views/LoginView.vue'),
        },
        {
            path: '/auth/register',
            name: 'Register',
            component: () => import('@/views/RegisterView.vue'),
        },
        {
            path: '/about',
            name: 'About',
            component: () => import('@/views/AboutView.vue'),
        },
        {
            path: '/profile',
            name: 'Profile',
            component: () => import('@/views/ProfileView.vue'),
            meta: { requiresAuth: true },
        },
    ],
});

router.beforeEach((to, _from, next) => {
    const authStore = useAuthStore();
    if (to.meta.requiresAuth && !authStore.isAuthenticated) {
        next({ name: 'Login' });
    } else {
        next();
    }
});

export default router;
