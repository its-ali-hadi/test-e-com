import { defineStore } from 'pinia';
// import api from '@/services/api';

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: JSON.parse(localStorage.getItem('user') || 'null'),
        token: localStorage.getItem('token') || null,
    }),
    getters: {
        isAuthenticated: (state) => !!state.token,
    },
    actions: {
        async login(credentials: any) {
            // Mock login for now
            // const response = await api.post('/auth/login', credentials);
            // this.token = response.data.token;
            // this.user = response.data.user;

            // Mocking success
            this.token = 'mock-token';
            this.user = { name: 'User', email: credentials.email };

            localStorage.setItem('token', this.token);
            localStorage.setItem('user', JSON.stringify(this.user));
        },
        async register(data: any) {
            // Mock register
            this.token = 'mock-token';
            this.user = { name: data.name, email: data.email };
            localStorage.setItem('token', this.token);
            localStorage.setItem('user', JSON.stringify(this.user));
        },
        logout() {
            this.user = null;
            this.token = null;
            localStorage.removeItem('token');
            localStorage.removeItem('user');
        },
    },
});
