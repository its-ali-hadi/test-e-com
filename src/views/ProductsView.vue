<template>
  <div class="container mx-auto px-4 py-8">
    <div class="flex flex-col md:flex-row gap-8">
      <!-- Sidebar -->
      <aside class="w-full md:w-64 flex-shrink-0">
        <FilterSidebar 
          :filters="filters" 
          @update:filters="updateFilters"
          @clear="clearFilters"
        />
      </aside>

      <!-- Main Content -->
      <div class="flex-1">
        <!-- Toolbar -->
        <div class="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
          <p class="text-gray-500">عرض {{ products.length }} منتج</p>
          <div class="flex items-center gap-4">
            <select 
              v-model="sort" 
              class="border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
            >
              <option value="newest">الأحدث</option>
              <option value="price_asc">السعر: من الأقل للأعلى</option>
              <option value="price_desc">السعر: من الأعلى للأقل</option>
              <option value="best_selling">الأكثر مبيعاً</option>
            </select>
          </div>
        </div>

        <!-- Grid -->
        <div v-if="loading" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <div v-for="i in 8" :key="i" class="bg-white rounded-xl h-80 animate-pulse"></div>
        </div>
        
        <div v-else-if="products.length === 0" class="text-center py-12">
          <p class="text-gray-500 text-lg">لا توجد منتجات تطابق بحثك.</p>
          <button @click="clearFilters" class="text-primary hover:underline mt-2">مسح الفلاتر</button>
        </div>

        <div v-else class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <ProductCard 
            v-for="product in products" 
            :key="product.id" 
            :product="product"
            @add-to-cart="addToCart"
          />
        </div>

        <!-- Pagination -->
        <div class="mt-12 flex justify-center">
          <nav class="flex gap-2">
            <button class="px-4 py-2 border rounded hover:bg-gray-50 disabled:opacity-50" disabled>السابق</button>
            <button class="px-4 py-2 bg-primary text-white rounded">1</button>
            <button class="px-4 py-2 border rounded hover:bg-gray-50">2</button>
            <button class="px-4 py-2 border rounded hover:bg-gray-50">3</button>
            <button class="px-4 py-2 border rounded hover:bg-gray-50">التالي</button>
          </nav>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import FilterSidebar from '@/components/FilterSidebar.vue';
import ProductCard from '@/components/ProductCard.vue';
import { useProductsStore } from '@/stores/products';
import { useCartStore } from '@/stores/cart';

import { useToast } from '@/composables/useToast';

const productsStore = useProductsStore();
const cartStore = useCartStore();
const { addToast } = useToast();

const products = ref<any[]>([]);
const loading = ref(true);
const sort = ref('newest');
const filters = ref({
  categories: [],
  sizes: [],
  colors: [],
  minPrice: null,
  maxPrice: null,
});

const fetchProducts = async () => {
  loading.value = true;
  await productsStore.fetchProducts({ ...filters.value, sort: sort.value });
  products.value = productsStore.products;
  loading.value = false;
};

onMounted(fetchProducts);

watch([filters, sort], fetchProducts, { deep: true });

const updateFilters = (newFilters: any) => {
  filters.value = newFilters;
};

const clearFilters = () => {
  filters.value = {
    categories: [],
    sizes: [],
    colors: [],
    minPrice: null,
    maxPrice: null,
  };
};

const addToCart = (product: any) => {
  cartStore.addItem(product);
  addToast('تمت الإضافة للسلة', 'success');
};
</script>
