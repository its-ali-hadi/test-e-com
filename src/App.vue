<template>
  <div class="min-h-screen flex flex-col bg-gray-50" dir="rtl">
    <Navbar />
    <main class="flex-grow">
      <router-view></router-view>
    </main>
    <Footer />
    <Toast />
  </div>
</template>

<script setup lang="ts">
import Navbar from '@/components/Navbar.vue';
import Footer from '@/components/Footer.vue';
import Toast from '@/components/ui/Toast.vue';
</script>
