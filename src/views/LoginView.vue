<template>
  <div class="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
    <div class="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-sm border border-gray-100">
      <div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">تسجيل الدخول</h2>
        <p class="mt-2 text-center text-sm text-gray-600">
          أو
          <router-link to="/auth/register" class="font-medium text-primary hover:text-secondary transition-colors">
            إنشاء حساب جديد
          </router-link>
        </p>
      </div>
      <form class="mt-8 space-y-6" @submit.prevent="handleLogin">
        <div class="rounded-md shadow-sm -space-y-px">
          <div>
            <label for="email-address" class="sr-only">البريد الإلكتروني</label>
            <input 
              id="email-address" 
              name="email" 
              type="email" 
              required 
              v-model="email"
              class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm" 
              placeholder="البريد الإلكتروني" 
            />
          </div>
          <div>
            <label for="password" class="sr-only">كلمة المرور</label>
            <input 
              id="password" 
              name="password" 
              type="password" 
              required 
              v-model="password"
              class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm" 
              placeholder="كلمة المرور" 
            />
          </div>
        </div>

        <div class="flex items-center justify-between">
          <div class="flex items-center">
            <input id="remember-me" name="remember-me" type="checkbox" class="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded" />
            <label for="remember-me" class="mr-2 block text-sm text-gray-900">تذكرني</label>
          </div>

          <div class="text-sm">
            <a href="#" class="font-medium text-primary hover:text-secondary">نسيت كلمة المرور؟</a>
          </div>
        </div>

        <div>
          <button 
            type="submit" 
            :disabled="loading"
            class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-70"
          >
            <span v-if="loading">جاري التحميل...</span>
            <span v-else>تسجيل الدخول</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

import { useToast } from '@/composables/useToast';

const router = useRouter();
const authStore = useAuthStore();
const { addToast } = useToast();

const email = ref('');
const password = ref('');
const loading = ref(false);

const handleLogin = async () => {
  loading.value = true;
  try {
    await authStore.login({ email: email.value, password: password.value });
    addToast('تم تسجيل الدخول بنجاح', 'success');
    router.push('/');
  } catch (error) {
    addToast('فشل تسجيل الدخول', 'error');
  } finally {
    loading.value = false;
  }
};
</script>
