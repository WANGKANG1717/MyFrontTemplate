<template>
  <div>
    <el-button type="primary" :icon="Edit">Hello World</el-button>
    <Test />
  </div>
</template>

<script setup lang="ts">
import { Edit } from '@element-plus/icons-vue';
import Test from '@/components/Test.vue';
</script>

<style scoped></style>
