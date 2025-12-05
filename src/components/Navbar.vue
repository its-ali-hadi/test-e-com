<template>
  <nav class="bg-white shadow-sm sticky top-0 z-50">
    <div class="container mx-auto px-4">
      <div class="flex justify-between items-center h-16">
        <!-- Logo -->
        <router-link to="/" class="flex items-center gap-2 text-2xl font-bold text-primary">
          <ShoppingBagIcon class="w-8 h-8 text-secondary" />
          <span>Novx Store</span>
        </router-link>

        <!-- Desktop Search -->
        <div class="hidden md:flex flex-1 max-w-lg mx-8">
          <div class="relative w-full">
            <input
              type="text"
              placeholder="ابحث عن منتج..."
              class="w-full px-4 py-2 pr-10 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
            />
            <MagnifyingGlassIcon class="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center gap-6">
          <router-link to="/" class="text-gray-600 hover:text-primary font-medium transition-colors">الرئيسية</router-link>
          <router-link to="/products" class="text-gray-600 hover:text-primary font-medium transition-colors">المنتجات</router-link>
          <router-link to="/about" class="text-gray-600 hover:text-primary font-medium transition-colors">عن المتجر</router-link>
        </div>

        <!-- Actions -->
        <div class="hidden md:flex items-center gap-4 mr-6">
          <router-link to="/cart" class="relative p-2 text-gray-600 hover:text-primary transition-colors">
            <ShoppingCartIcon class="w-6 h-6" />
            <span v-if="cartStore.count > 0" class="absolute top-0 right-0 bg-secondary text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
              {{ cartStore.count }}
            </span>
          </router-link>

          <div v-if="authStore.isAuthenticated" class="relative group">
            <button class="flex items-center gap-2 text-gray-600 hover:text-primary font-medium">
              <UserCircleIcon class="w-6 h-6" />
              <span>{{ authStore.user?.name }}</span>
            </button>
            <!-- Dropdown -->
            <div class="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 hidden group-hover:block border border-gray-100">
              <router-link to="/profile" class="block px-4 py-2 text-gray-700 hover:bg-gray-50">الملف الشخصي</router-link>
              <button @click="handleLogout" class="block w-full text-right px-4 py-2 text-red-600 hover:bg-gray-50">تسجيل الخروج</button>
            </div>
          </div>
          <router-link v-else to="/auth/login" class="px-4 py-2 rounded-lg font-medium transition-all duration-200 bg-primary text-white hover:bg-gray-800 hover:shadow-lg">
            تسجيل الدخول
          </router-link>
        </div>

        <!-- Mobile Menu Button -->
        <button @click="isMenuOpen = !isMenuOpen" class="md:hidden p-2 text-gray-600">
          <Bars3Icon v-if="!isMenuOpen" class="w-6 h-6" />
          <XMarkIcon v-else class="w-6 h-6" />
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div v-if="isMenuOpen" class="md:hidden bg-white border-t border-gray-100 pb-4">
      <div class="p-4">
        <input
          type="text"
          placeholder="ابحث عن منتج..."
          class="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <div class="flex flex-col gap-2 px-4">
        <router-link to="/" class="py-2 text-gray-600 hover:text-primary border-b border-gray-50">الرئيسية</router-link>
        <router-link to="/products" class="py-2 text-gray-600 hover:text-primary border-b border-gray-50">المنتجات</router-link>
        <router-link to="/about" class="py-2 text-gray-600 hover:text-primary border-b border-gray-50">عن المتجر</router-link>
        <router-link to="/cart" class="py-2 text-gray-600 hover:text-primary border-b border-gray-50 flex justify-between">
          <span>السلة</span>
          <span v-if="cartStore.count > 0" class="bg-secondary text-white text-xs font-bold px-2 py-1 rounded-full">{{ cartStore.count }}</span>
        </router-link>
        <div v-if="authStore.isAuthenticated" class="py-2 border-b border-gray-50">
          <div class="font-medium text-gray-900 mb-2">{{ authStore.user?.name }}</div>
          <router-link to="/profile" class="block py-1 text-sm text-gray-600">الملف الشخصي</router-link>
          <button @click="handleLogout" class="block w-full text-right py-1 text-sm text-red-600">تسجيل الخروج</button>
        </div>
        <router-link v-else to="/auth/login" class="mt-2 w-full text-center px-4 py-2 rounded-lg font-medium transition-all duration-200 bg-primary text-white hover:bg-gray-800 hover:shadow-lg">
          تسجيل الدخول
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useCartStore } from '@/stores/cart';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';
import { 
  ShoppingBagIcon, 
  MagnifyingGlassIcon, 
  ShoppingCartIcon, 
  UserCircleIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/vue/24/outline';

const cartStore = useCartStore();
const authStore = useAuthStore();
const router = useRouter();
const isMenuOpen = ref(false);

const handleLogout = () => {
  authStore.logout();
  router.push('/');
  isMenuOpen.value = false;
};
</script>
