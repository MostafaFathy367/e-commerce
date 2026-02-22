<template>
  <div class="container mx-auto p-4" v-loading="loading">
    <el-carousel v-if="products.length > 0" height="450px" class="rounded-xl shadow-lg mb-10" motion-blur :autoplay="false">
      <el-carousel-item v-for="item in products.slice(0, 3)" :key="item.id">
        <div class="relative h-full w-full">
          <el-image :src="item.thumbnail" class="w-full h-full object-cover" fit="scale-down"/>
          <div class="absolute bottom-0 bg-black/50 w-full p-6 text-white text-right">
            <h3 class="text-2xl font-bold">{{ item.title }}</h3>
            <p>خصم حصري لفترة محدودة!</p>
          </div>
        </div>
      </el-carousel-item>
    </el-carousel>

    <h2 class="text-3xl font-bold mb-8 text-right border-r-4 border-blue-500 pr-4">أحدث المنتجات</h2>
    
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <el-card 
        v-for="product in products" 
        :key="product.id" 
        :body-style="{ padding: '0px' }" 
        class="hover:-translate-y-2 transition-transform duration-300"
      >
        <div class="h-56 overflow-hidden">
           <img :src="product.thumbnail" class="w-full h-full object-contain bg-gray-50" />
        </div>
        
        <div class="p-4 text-right">
          <span class="font-bold text-lg block truncate">{{ product.title }}</span>
          <div class="flex justify-between items-center mt-3">
            <span class="text-green-600 font-bold">${{ product.price }}</span>
            <el-tag type="warning" size="small">{{ product.category }}</el-tag>
          </div>
          
          <div class="flex gap-2 mt-5">
            <el-button class="flex-1" type="primary" @click="$router.push(`/product/${product.id}`)">
              التفاصيل
            </el-button>
            <el-button type="success" :icon="Plus" circle @click="addToCart(product)" />
          </div>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { Plus } from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';

const products = ref([]);
const loading = ref(true);

// جلب البيانات من Mock API
const fetchProducts = async () => {
  try {
    const res = await fetch('https://dummyjson.com/products?limit=12');
    const data = await res.json();
    products.value = data.products;
  } catch (error) {
    ElMessage.error('فشل في تحميل المنتجات');
  } finally {
    loading.value = false;
  }
};

const addToCart = (product) => {
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const existingItem = cart.find(item => item.id === product.id);

  if (existingItem) {
    existingItem.quantity = (existingItem.quantity || 1) + 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  window.dispatchEvent(new Event('cart-updated'));
  ElMessage.success(`تمت إضافة ${product.title} للسلة`);
};

onMounted(fetchProducts);
</script>