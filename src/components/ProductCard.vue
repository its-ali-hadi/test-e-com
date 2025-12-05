<template>
  <div class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden group border border-gray-100">
    <!-- Image -->
    <div class="relative aspect-[3/4] overflow-hidden bg-gray-100">
      <img 
        :src="product.image" 
        :alt="product.name" 
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        loading="lazy"
      />
      <!-- Quick Actions -->
      <div class="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex gap-2 justify-center bg-gradient-to-t from-black/50 to-transparent">
        <button 
          @click.prevent="$emit('add-to-cart', product)"
          class="bg-white text-primary p-2 rounded-full hover:bg-primary hover:text-white transition-colors shadow-lg"
          title="إضافة للسلة"
        >
          <ShoppingCartIcon class="w-5 h-5" />
        </button>
        <router-link 
          :to="`/product/${product.id}`"
          class="bg-white text-gray-600 p-2 rounded-full hover:bg-primary hover:text-white transition-colors shadow-lg"
          title="التفاصيل"
        >
          <EyeIcon class="w-5 h-5" />
        </router-link>
      </div>
      <!-- Badge -->
      <div v-if="product.discount" class="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
        -{{ product.discount }}%
      </div>
    </div>

    <!-- Info -->
    <div class="p-4">
      <div class="text-xs text-gray-500 mb-1">{{ product.category }}</div>
      <h3 class="font-bold text-gray-900 mb-2 truncate group-hover:text-primary transition-colors">
        <router-link :to="`/product/${product.id}`">{{ product.name }}</router-link>
      </h3>
      <div class="flex items-center justify-between">
        <div class="font-bold text-lg text-primary">{{ product.price.toLocaleString() }} د.ع</div>
        <div class="flex items-center text-yellow-400 text-sm">
          <StarIcon class="w-4 h-4 fill-current" />
          <span class="text-gray-400 mr-1">({{ product.rating }})</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ShoppingCartIcon, EyeIcon, StarIcon } from '@heroicons/vue/24/outline';

defineProps<{
  product: {
    id: number;
    name: string;
    price: number;
    image: string;
    category: string;
    rating: number;
    discount?: number;
  }
}>();

defineEmits(['add-to-cart']);
</script>
