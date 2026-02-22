<template>
  <div class="w-5xl m-auto">
    <el-carousel height="90vh">
        <el-carousel-item v-for="item in items" :key="item.id" :style="{backgroundImage: `url(${item.image})`}" class="flex items-center justify-center">
          <h3 class="small justify-center" text="2xl">{{ item.title }}</h3>
        </el-carousel-item>
      </el-carousel>
  </div>
</template>

<script lang="ts" setup>
import background from "@/images/Background.svg"
const items = [
  {
    id: 1,
    image: background,
    title: 'Fresh Vegetables Big discount'
  }
]
</script>

<style>
.el-carousel__item {
  background-repeat: no-repeat;
  background-size: contain;
}
.el-carousel__item h3 {
  color: #475669;
  opacity: 0.75;
  line-height: 150px;
  margin: 0;
  text-align: center;
} 
</style>