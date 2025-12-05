<template>
  <div class="container mx-auto px-4 py-8" v-if="product">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
      <!-- Gallery -->
      <div class="space-y-4">
        <div class="aspect-square bg-gray-100 rounded-2xl overflow-hidden">
          <img :src="selectedImage || product.image" :alt="product.name" class="w-full h-full object-cover" />
        </div>
        <div class="grid grid-cols-4 gap-4">
          <button 
            v-for="(img, idx) in product.images" 
            :key="idx"
            @click="selectedImage = img"
            class="aspect-square rounded-lg overflow-hidden border-2 transition-colors"
            :class="selectedImage === img ? 'border-primary' : 'border-transparent hover:border-gray-200'"
          >
            <img :src="img" class="w-full h-full object-cover" />
          </button>
        </div>
      </div>

      <!-- Info -->
      <div>
        <div class="mb-6">
          <h1 class="text-3xl font-bold text-gray-900 mb-2">{{ product.name }}</h1>
          <div class="flex items-center gap-4 mb-4">
            <div class="text-2xl font-bold text-primary">{{ product.price.toLocaleString() }} د.ع</div>
            <div class="flex items-center text-yellow-400">
              <StarIcon class="w-5 h-5 fill-current" />
              <span class="text-gray-500 mr-1 text-sm">({{ product.rating }} تقييم)</span>
            </div>
          </div>
          <p class="text-gray-600 leading-relaxed">{{ product.description }}</p>
        </div>

        <div class="border-t border-gray-100 py-6 space-y-6">
          <!-- Colors -->
          <div>
            <h3 class="font-medium mb-3">اللون</h3>
            <div class="flex gap-3">
              <button 
                v-for="color in product.colors" 
                :key="color"
                @click="selectedColor = color"
                class="w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all"
                :class="selectedColor === color ? 'border-primary ring-2 ring-primary/20' : 'border-gray-200'"
                :style="{ backgroundColor: getColorHex(color) }"
                :title="color"
              >
                <CheckIcon v-if="selectedColor === color" class="w-5 h-5 text-white drop-shadow-md" />
              </button>
            </div>
          </div>

          <!-- Sizes -->
          <div>
            <h3 class="font-medium mb-3">المقاس</h3>
            <div class="flex gap-3">
              <button 
                v-for="size in product.sizes" 
                :key="size"
                @click="selectedSize = size"
                class="w-12 h-12 rounded-lg border-2 flex items-center justify-center font-medium transition-all"
                :class="selectedSize === size ? 'border-primary bg-primary text-white' : 'border-gray-200 hover:border-primary/50'"
              >
                {{ size }}
              </button>
            </div>
          </div>

          <!-- Quantity & Add -->
          <div class="flex gap-4">
            <div class="flex items-center border border-gray-300 rounded-lg">
              <button @click="quantity > 1 && quantity--" class="px-4 py-2 hover:bg-gray-50 text-gray-600">-</button>
              <span class="w-12 text-center font-medium">{{ quantity }}</span>
              <button @click="quantity++" class="px-4 py-2 hover:bg-gray-50 text-gray-600">+</button>
            </div>
            <button 
              @click="addToCart"
              class="flex-1 bg-primary text-white font-bold py-3 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
              :disabled="!selectedColor || !selectedSize"
            >
              <ShoppingCartIcon class="w-6 h-6" />
              <span>إضافة للسلة</span>
            </button>
          </div>
          <p v-if="(!selectedColor || !selectedSize) && showValidation" class="text-red-500 text-sm">يرجى اختيار اللون والمقاس</p>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="container mx-auto px-4 py-12 text-center">
    <div class="animate-pulse">
      <div class="h-96 bg-gray-200 rounded-2xl mb-8"></div>
      <div class="h-8 bg-gray-200 rounded w-1/3 mx-auto mb-4"></div>
      <div class="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useProductsStore } from '@/stores/products';
import { useCartStore } from '@/stores/cart';
import { useToast } from '@/composables/useToast';
import { StarIcon, ShoppingCartIcon, CheckIcon } from '@heroicons/vue/24/solid';

const route = useRoute();
const productsStore = useProductsStore();
const cartStore = useCartStore();
const { addToast } = useToast();

const product = ref<any>(null);
const selectedImage = ref('');
const selectedColor = ref('');
const selectedSize = ref('');
const quantity = ref(1);
const showValidation = ref(false);

onMounted(async () => {
  const id = Number(route.params.id);
  await productsStore.fetchProduct(id);
  product.value = productsStore.currentProduct;
  if (product.value) {
    selectedImage.value = product.value.image;
  }
});

const getColorHex = (name: string) => {
  const colors: Record<string, string> = {
    'Black': '#000000',
    'White': '#ffffff',
    'Blue': '#3b82f6',
    'Red': '#ef4444',
    'Beige': '#f5f5dc'
  };
  return colors[name] || '#cccccc';
};

const addToCart = () => {
  if (!selectedColor.value || !selectedSize.value) {
    showValidation.value = true;
    return;
  }
  cartStore.addItem(product.value, quantity.value, {
    size: selectedSize.value,
    color: selectedColor.value
  });
  addToast('تمت الإضافة للسلة بنجاح', 'success');
};
</script>
