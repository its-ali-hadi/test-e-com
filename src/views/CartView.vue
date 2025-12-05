<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-8">سلة التسوق</h1>

    <div v-if="cartStore.items.length > 0" class="flex flex-col lg:flex-row gap-8">
      <!-- Cart Items -->
      <div class="flex-1 space-y-4">
        <div 
          v-for="item in cartStore.items" 
          :key="`${item.id}-${item.size}-${item.color}`"
          class="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4"
        >
          <div class="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
            <img :src="item.image" :alt="item.name" class="w-full h-full object-cover" />
          </div>
          
          <div class="flex-1 flex flex-col justify-between">
            <div class="flex justify-between items-start">
              <div>
                <h3 class="font-bold text-gray-900">{{ item.name }}</h3>
                <p class="text-sm text-gray-500 mt-1">
                  {{ item.color }} / {{ item.size }}
                </p>
              </div>
              <button @click="cartStore.removeItem(item.id)" class="text-red-500 hover:bg-red-50 p-1 rounded">
                <TrashIcon class="w-5 h-5" />
              </button>
            </div>

            <div class="flex justify-between items-center mt-4">
              <div class="font-bold text-primary">{{ item.price.toLocaleString() }} د.ع</div>
              <div class="flex items-center border border-gray-200 rounded-lg">
                <button 
                  @click="cartStore.updateQuantity(item.id, item.quantity - 1)"
                  class="px-3 py-1 hover:bg-gray-50 text-gray-600"
                >-</button>
                <span class="w-8 text-center text-sm font-medium">{{ item.quantity }}</span>
                <button 
                  @click="cartStore.updateQuantity(item.id, item.quantity + 1)"
                  class="px-3 py-1 hover:bg-gray-50 text-gray-600"
                >+</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Summary -->
      <div class="w-full lg:w-80 flex-shrink-0">
        <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
          <h3 class="font-bold text-lg mb-4">ملخص الطلب</h3>
          <div class="space-y-3 text-sm mb-6">
            <div class="flex justify-between text-gray-600">
              <span>المجموع الفرعي</span>
              <span>{{ cartStore.subtotal.toLocaleString() }} د.ع</span>
            </div>
            <div class="flex justify-between text-gray-600">
              <span>الشحن</span>
              <span>{{ shippingCost.toLocaleString() }} د.ع</span>
            </div>
            <div class="border-t border-gray-100 pt-3 flex justify-between font-bold text-lg text-gray-900">
              <span>الإجمالي</span>
              <span>{{ (cartStore.total + shippingCost).toLocaleString() }} د.ع</span>
            </div>
          </div>
          <button class="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-gray-800 transition-colors">
            متابعة الشراء
          </button>
          <div class="mt-4 flex items-center justify-center gap-2 text-gray-400">
            <LockClosedIcon class="w-4 h-4" />
            <span class="text-xs">دفع آمن 100%</span>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-16 bg-white rounded-xl border border-dashed border-gray-200">
      <ShoppingBagIcon class="w-16 h-16 text-gray-300 mx-auto mb-4" />
      <h2 class="text-xl font-bold text-gray-900 mb-2">سلتك فارغة</h2>
      <p class="text-gray-500 mb-6">يبدو أنك لم تضف أي منتجات بعد.</p>
      <router-link to="/products" class="inline-block bg-primary text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors">
        تصفح المنتجات
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useCartStore } from '@/stores/cart';
import { TrashIcon, LockClosedIcon, ShoppingBagIcon } from '@heroicons/vue/24/outline';

const cartStore = useCartStore();
const shippingCost = computed(() => cartStore.subtotal > 120000 ? 0 : 10000);
</script>
