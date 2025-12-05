<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-8">الملف الشخصي</h1>
    
    <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 max-w-2xl">
      <div class="flex items-center gap-4 mb-6">
        <div class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary text-2xl font-bold">
          {{ authStore.user?.name.charAt(0).toUpperCase() }}
        </div>
        <div>
          <h2 class="text-xl font-bold">{{ authStore.user?.name }}</h2>
          <p class="text-gray-500">{{ authStore.user?.email }}</p>
        </div>
      </div>

      <div class="border-t border-gray-100 pt-6">
        <h3 class="font-bold mb-4">الطلبات السابقة</h3>
        <p class="text-gray-500">لا توجد طلبات سابقة.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();
</script>
