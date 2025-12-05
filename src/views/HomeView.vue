<template>
  <div>
    <!-- Hero Section -->
    <section class="relative bg-gray-900 text-white overflow-hidden">
      <div class="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80" 
          alt="Banner" 
          class="w-full h-full object-cover opacity-40"
        />
      </div>
      <div class="container mx-auto px-4 py-24 md:py-32 relative z-10">
        <div class="max-w-2xl">
          <h1 class="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            أحدث صيحات الموضة <br/>
            <span class="text-accent">بأسعار لا تقاوم</span>
          </h1>
          <p class="text-lg md:text-xl text-gray-300 mb-8">
            اكتشف مجموعتنا الجديدة من الملابس والاكسسوارات المصممة خصيصاً لك. جودة عالية وتصاميم عصرية.
          </p>
          <router-link 
            to="/products" 
            class="inline-block bg-white text-gray-900 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors transform hover:scale-105"
          >
            تسوق الآن
          </router-link>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="py-12 bg-white border-b border-gray-100">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div class="p-6">
            <div class="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <TruckIcon class="w-8 h-8" />
            </div>
            <h3 class="font-bold text-lg mb-2">شحن سريع ومجاني</h3>
            <p class="text-gray-500">للطلبات التي تزيد عن 120,000 د.ع</p>
          </div>
          <div class="p-6">
            <div class="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <ShieldCheckIcon class="w-8 h-8" />
            </div>
            <h3 class="font-bold text-lg mb-2">ضمان الجودة</h3>
            <p class="text-gray-500">منتجات أصلية 100%</p>
          </div>
          <div class="p-6">
            <div class="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <ArrowPathIcon class="w-8 h-8" />
            </div>
            <h3 class="font-bold text-lg mb-2">استبدال سهل</h3>
            <p class="text-gray-500">خلال 14 يوم من الشراء</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Best Sellers -->
    <section class="py-16 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="flex justify-between items-end mb-8">
          <div>
            <h2 class="text-3xl font-bold text-gray-900 mb-2">الأكثر مبيعاً</h2>
            <p class="text-gray-500">اختياراتنا المفضلة لهذا الموسم</p>
          </div>
          <router-link to="/products" class="text-primary font-medium hover:underline">عرض الكل</router-link>
        </div>

        <div v-if="loading" class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div v-for="i in 4" :key="i" class="bg-white rounded-xl h-80 animate-pulse"></div>
        </div>
        
        <div v-else class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <ProductCard 
            v-for="product in products" 
            :key="product.id" 
            :product="product"
            @add-to-cart="addToCart"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { TruckIcon, ShieldCheckIcon, ArrowPathIcon } from '@heroicons/vue/24/outline';
import ProductCard from '@/components/ProductCard.vue';
import { useProductsStore } from '@/stores/products';
import { useCartStore } from '@/stores/cart';

import { useToast } from '@/composables/useToast';

const productsStore = useProductsStore();
const cartStore = useCartStore();
const { addToast } = useToast();

const products = ref<any[]>([]);
const loading = ref(true);

onMounted(async () => {
  await productsStore.fetchProducts({ limit: 4, sort: 'best_selling' });
  products.value = productsStore.products.slice(0, 4);
  loading.value = false;
});

const addToCart = (product: any) => {
  cartStore.addItem(product);
  addToast('تمت الإضافة للسلة', 'success');
};
</script>
