<script setup lang="ts">
import HeaderComponent from './components/HeaderComponent.vue';

</script>

<template>
  <el-config-provider direction="rtl">
    <div class="min-h-screen bg-gray-50">
      <HeaderComponent />
      <main class="py-6">
        <RouterView />
      </main>
    </div>
  </el-config-provider>
</template>

<style scoped></style>
