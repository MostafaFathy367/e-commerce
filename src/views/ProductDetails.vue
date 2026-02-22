<template>
  <div class="container mx-auto p-4" v-if="product">
    <el-breadcrumb separator="/" class="mb-6">
      <el-breadcrumb-item :to="{ path: '/' }">الرئيسية</el-breadcrumb-item>
      <el-breadcrumb-item>تفاصيل المنتج</el-breadcrumb-item>
    </el-breadcrumb>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white p-8 rounded-2xl shadow-sm">
      <div class="space-y-4">
        <img :src="product.thumbnail" class="w-full rounded-xl border" />
        <div class="grid grid-cols-4 gap-2">
          <img v-for="img in product.images.slice(0,4)" :key="img" :src="img" class="h-20 w-full object-cover rounded cursor-pointer border hover:border-blue-500" />
        </div>
      </div>

      <div class="text-right flex flex-col justify-center">
        <el-tag class="mb-2 w-fit ml-auto">{{ product.brand }}</el-tag>
        <h1 class="text-4xl font-extrabold mb-4">{{ product.title }}</h1>
        <p class="text-2xl text-red-500 mb-6 font-bold">${{ product.price }}</p>
        <p class="text-gray-500 leading-relaxed mb-8 text-lg">{{ product.description }}</p>
        
        <div class="flex gap-4">
          <el-button type="primary" size="large" class="w-full" @click="addToCart(product)">
            إضافة للسلة
          </el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { ElMessage } from 'element-plus';

const route = useRoute();
const product = ref(null);

onMounted(async () => {
  const id = route.params.id;
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  product.value = await res.json();
});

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
</script>