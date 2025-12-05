<template>
  <div class="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
    <div class="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-sm border border-gray-100">
      <div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">إنشاء حساب جديد</h2>
        <p class="mt-2 text-center text-sm text-gray-600">
          أو
          <router-link to="/auth/login" class="font-medium text-primary hover:text-secondary transition-colors">
            تسجيل الدخول
          </router-link>
        </p>
      </div>
      <form class="mt-8 space-y-6" @submit.prevent="handleRegister">
        <div class="rounded-md shadow-sm -space-y-px">
          <div>
            <label for="name" class="sr-only">الاسم الكامل</label>
            <input 
              id="name" 
              name="name" 
              type="text" 
              required 
              v-model="form.name"
              class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm" 
              placeholder="الاسم الكامل" 
            />
          </div>
          <div>
            <label for="email-address" class="sr-only">البريد الإلكتروني</label>
            <input 
              id="email-address" 
              name="email" 
              type="email" 
              required 
              v-model="form.email"
              class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm" 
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
              v-model="form.password"
              class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm" 
              placeholder="كلمة المرور" 
            />
          </div>
          <div>
            <label for="confirm-password" class="sr-only">تأكيد كلمة المرور</label>
            <input 
              id="confirm-password" 
              name="confirm-password" 
              type="password" 
              required 
              v-model="form.confirmPassword"
              class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm" 
              placeholder="تأكيد كلمة المرور" 
            />
          </div>
        </div>

        <div v-if="error" class="text-red-500 text-sm text-center">{{ error }}</div>

        <div>
          <button 
            type="submit" 
            :disabled="loading"
            class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-70"
          >
            <span v-if="loading">جاري التحميل...</span>
            <span v-else>إنشاء حساب</span>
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

const form = ref({
  name: '',
  email: '',
  password: '',
  confirmPassword: ''
});
const loading = ref(false);
const error = ref('');

const handleRegister = async () => {
  if (form.value.password !== form.value.confirmPassword) {
    error.value = 'كلمات المرور غير متطابقة';
    return;
  }
  
  loading.value = true;
  error.value = '';
  
  try {
    await authStore.register({ 
      name: form.value.name, 
      email: form.value.email, 
      password: form.value.password 
    });
    addToast('تم إنشاء الحساب بنجاح', 'success');
    router.push('/');
  } catch (err) {
    error.value = 'فشل إنشاء الحساب';
    addToast('فشل إنشاء الحساب', 'error');
  } finally {
    loading.value = false;
  }
};
</script>
