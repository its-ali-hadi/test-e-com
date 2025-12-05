<template>
  <footer class="bg-gray-900 text-gray-300 pt-16 pb-8">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <!-- Brand -->
        <div>
          <h3 class="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <span>Novx Store</span>
          </h3>
          <p class="text-gray-400 leading-relaxed">
            وجهتك الأولى للأزياء العصرية. نقدم أفضل المنتجات بجودة عالية وأسعار منافسة.
          </p>
        </div>

        <!-- Links -->
        <div>
          <h4 class="text-white font-bold mb-4">روابط سريعة</h4>
          <ul class="space-y-2">
            <li><router-link to="/" class="hover:text-white transition-colors">الرئيسية</router-link></li>
            <li><router-link to="/products" class="hover:text-white transition-colors">المنتجات</router-link></li>
            <li><router-link to="/about" class="hover:text-white transition-colors">عن المتجر</router-link></li>
            <li><router-link to="/contact" class="hover:text-white transition-colors">اتصل بنا</router-link></li>
          </ul>
        </div>

        <!-- Categories -->
        <div>
          <h4 class="text-white font-bold mb-4">الأقسام</h4>
          <ul class="space-y-2">
            <li><router-link to="/products?category=men" class="hover:text-white transition-colors">رجالي</router-link></li>
            <li><router-link to="/products?category=women" class="hover:text-white transition-colors">نسائي</router-link></li>
            <li><router-link to="/products?category=kids" class="hover:text-white transition-colors">أطفال</router-link></li>
            <li><router-link to="/products?category=accessories" class="hover:text-white transition-colors">اكسسوارات</router-link></li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h4 class="text-white font-bold mb-4">تواصل معنا</h4>
          <ul class="space-y-2 text-gray-400">
            <li>بغداد، العراق</li>
            <li>info@novxstore.com</li>
            <li dir="ltr">0000000000</li>
          </ul>
        </div>
      </div>

      <div class="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
        <p>&copy; {{ new Date().getFullYear() }} Novx Store. جميع الحقوق محفوظة.</p>
      </div>
    </div>
  </footer>
</template>
