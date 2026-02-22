<template>
  <div class="container mx-auto p-4 min-h-[70vh]">
    <h1 class="text-3xl font-bold mb-8 text-right flex items-center justify-end gap-2">
      عربة التسوق
      <el-icon><ShoppingCart /></el-icon>
    </h1>

    <div v-if="cartItems.length > 0" class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      <div class="lg:col-span-2 space-y-4">
        <el-card v-for="item in cartItems" :key="item.id" class="relative overflow-hidden shadow-sm hover:shadow-md transition">
          <div class="flex flex-row-reverse items-center gap-4">
            <img :src="item.thumbnail" class="w-24 h-24 object-cover rounded-lg bg-gray-100" />
            
            <div class="flex-1 text-right">
              <h3 class="font-bold text-lg text-gray-800">{{ item.title }}</h3>
              <p class="text-blue-600 font-bold mt-1">${{ item.price }}</p>
              
              <div class="flex items-center justify-end mt-4 gap-4">
                <el-input-number 
                  v-model="item.quantity" 
                  :min="1" 
                  size="small" 
                  @change="saveCart" 
                />
                <el-button type="danger" :icon="Delete" circle plain @click="removeItem(item.id)" />
              </div>
            </div>
          </div>
        </el-card>
      </div>

      <div class="lg:col-span-1">
        <el-card class="sticky top-24 bg-gray-50 border-none shadow-md">
          <h2 class="text-xl font-bold mb-6 text-right border-b pb-4">ملخص الطلب</h2>
          
          <div class="space-y-4 text-right">
            <div class="flex justify-between flex-row-reverse">
              <span class="text-gray-500">عدد المنتجات:</span>
              <span class="font-medium">{{ totalItems }}</span>
            </div>
            <div class="flex justify-between flex-row-reverse border-t pt-4">
              <span class="text-lg font-bold italic">الإجمالي الكلي:</span>
              <span class="text-2xl font-black text-green-600">${{ totalPrice.toFixed(2) }}</span>
            </div>
          </div>

          <el-button type="primary" size="large" class="w-full mt-8 h-12 text-lg" @click="checkout">
            إتمام عملية الشراء
          </el-button>
          
          <router-link to="/">
            <el-button text class="w-full mt-2 text-gray-500">متابعة التسوق</el-button>
          </router-link>
        </el-card>
      </div>
    </div>

    <el-empty v-else description="عربة التسوق فارغة حالياً" :image-size="200">
      <router-link to="/">
        <el-button type="primary">تصفح المنتجات الآن</el-button>
      </router-link>
    </el-empty>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { ShoppingCart, Delete } from '@element-plus/icons-vue';
import { ElMessageBox, ElMessage } from 'element-plus';

const cartItems = ref([]);

// تحميل السلة من LocalStorage
const loadCart = () => {
  const data = JSON.parse(localStorage.getItem('cart') || '[]');
  // إضافة خاصية الكمية إذا لم تكن موجودة
  cartItems.value = data.map(item => ({
    ...item,
    quantity: item.quantity || 1
  }));
};

// حفظ التغييرات في LocalStorage وإرسال حدث التحديث للـ Navbar
const saveCart = () => {
  localStorage.setItem('cart', JSON.stringify(cartItems.value));
  window.dispatchEvent(new Event('cart-updated'));
};

const removeItem = (id) => {
  ElMessageBox.confirm('هل أنت متأكد من حذف هذا المنتج من السلة؟', 'تنبيه', {
    confirmButtonText: 'نعم، احذف',
    cancelButtonText: 'إلغاء',
    type: 'warning',
    center: true,
  }).then(() => {
    cartItems.value = cartItems.value.filter(item => item.id !== id);
    saveCart();
    ElMessage.success('تم الحذف بنجاح');
  });
};

const checkout = () => {
  ElMessage.success('تم استلام طلبك! شكراً لتسوقك معنا.');
  cartItems.value = [];
  saveCart();
};

// الحسابات التلقائية (Computed)
const totalItems = computed(() => cartItems.value.reduce((sum, item) => sum + item.quantity, 0));
const totalPrice = computed(() => cartItems.value.reduce((sum, item) => sum + (item.price * item.quantity), 0));

onMounted(loadCart);
</script>