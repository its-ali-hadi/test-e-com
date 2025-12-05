<template>
  <div class="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
    <div class="flex justify-between items-center mb-4">
      <h3 class="font-bold text-lg">الفلاتر</h3>
      <button @click="$emit('clear')" class="text-sm text-red-500 hover:underline">مسح الكل</button>
    </div>

    <!-- Categories -->
    <div class="mb-6">
      <h4 class="font-medium mb-2">الأقسام</h4>
      <div class="space-y-2">
        <label v-for="cat in categories" :key="cat" class="flex items-center gap-2 cursor-pointer">
          <input 
            type="checkbox" 
            :value="cat" 
            v-model="localFilters.categories"
            class="rounded border-gray-300 text-primary focus:ring-primary"
          />
          <span class="text-gray-600">{{ cat }}</span>
        </label>
      </div>
    </div>

    <!-- Price Range -->
    <div class="mb-6">
      <h4 class="font-medium mb-2">السعر</h4>
      <div class="flex items-center gap-2">
        <input 
          type="number" 
          v-model="localFilters.minPrice" 
          placeholder="من"
          class="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:border-primary"
        />
        <span>-</span>
        <input 
          type="number" 
          v-model="localFilters.maxPrice" 
          placeholder="إلى"
          class="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:border-primary"
        />
      </div>
    </div>

    <!-- Sizes -->
    <div class="mb-6">
      <h4 class="font-medium mb-2">المقاس</h4>
      <div class="flex flex-wrap gap-2">
        <label v-for="size in sizes" :key="size" class="cursor-pointer">
          <input 
            type="checkbox" 
            :value="size" 
            v-model="localFilters.sizes"
            class="hidden peer"
          />
          <span class="px-3 py-1 border border-gray-200 rounded text-sm peer-checked:bg-primary peer-checked:text-white peer-checked:border-primary hover:border-primary transition-colors">
            {{ size }}
          </span>
        </label>
      </div>
    </div>

    <!-- Colors -->
    <div>
      <h4 class="font-medium mb-2">اللون</h4>
      <div class="flex flex-wrap gap-2">
        <label v-for="color in colors" :key="color.value" class="cursor-pointer">
          <input 
            type="checkbox" 
            :value="color.value" 
            v-model="localFilters.colors"
            class="hidden peer"
          />
          <span 
            class="w-8 h-8 rounded-full block border-2 border-transparent peer-checked:border-primary shadow-sm"
            :style="{ backgroundColor: color.hex }"
            :title="color.label"
          ></span>
        </label>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';

const props = defineProps<{
  filters: any;
}>();

const emit = defineEmits(['update:filters', 'clear']);

const categories = ['رجالي', 'نسائي', 'أطفال', 'اكسسوارات'];
const sizes = ['XS', 'S', 'M', 'L', 'XL'];
const colors = [
  { label: 'أسود', value: 'black', hex: '#000000' },
  { label: 'أبيض', value: 'white', hex: '#ffffff' },
  { label: 'أزرق', value: 'blue', hex: '#3b82f6' },
  { label: 'أحمر', value: 'red', hex: '#ef4444' },
  { label: 'بيج', value: 'beige', hex: '#f5f5dc' },
];

const localFilters = ref({ ...props.filters });

watch(localFilters, (newVal) => {
  emit('update:filters', newVal);
}, { deep: true });
</script>
