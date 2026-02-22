<template>
  <el-header class="bg-white shadow-md sticky top-0 z-50 p-0">
    <div class="container mx-auto h-full flex items-center justify-between px-4">
      
      <div class="flex items-center gap-4">
        <el-badge :value="cartCount" :hidden="cartCount === 0" type="danger">
          <el-button :icon="ShoppingCart" circle @click="goToCart" />
        </el-badge>
      </div>

      <div class="hidden md:flex gap-6 text-gray-600 font-medium">
        <router-link to="/" class="hover:text-blue-600 transition">الرئيسية</router-link>
        <router-link to="#" class="hover:text-blue-600 transition">الفئات</router-link>
        <router-link to="#" class="hover:text-blue-600 transition">العروض</router-link>
      </div>

      <div class="flex items-center cursor-pointer" @click="$router.push('/')">
        <span class="text-2xl font-black text-blue-600 tracking-tighter">GEM<span class="text-orange-500">STORE</span></span>
        <el-icon :size="28" class="ml-2 text-blue-600"><Shop /></el-icon>
      </div>

    </div>
  </el-header>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { ShoppingCart, Shop } from '@element-plus/icons-vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const cartItems = ref([]);

// جلب البيانات وتحديثها عند كل إضافة
const updateCartCount = () => {
  const data = JSON.parse(localStorage.getItem('cart') || '[]');
  cartItems.value = data;
};

// حساب عدد المنتجات
const cartCount = computed(() => cartItems.value.length);

// الاستماع لحدث التحديث (سنطلقه من صفحة المنتجات)
onMounted(() => {
  updateCartCount();
  window.addEventListener('cart-updated', updateCartCount);
});

const goToCart = () => {
  router.push('/cart');
};
</script>

<style scoped>
@import "tailwindcss" reference;
.router-link-active {
  @apply text-blue-600 border-b-2 border-blue-600;
}
</style>