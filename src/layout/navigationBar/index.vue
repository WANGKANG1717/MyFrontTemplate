<template>
  <el-scrollbar class="scrollbar">
    <el-menu
      background-color="$base-menu-background"
      text-color="white"
      active-text-color="skyblue"
      :default-active="route.path"
      :collapse="false"
    >
      <Menu :menuList="menuList" />
    </el-menu>
  </el-scrollbar>
</template>

<script setup lang="ts">
import Menu from './menu/index.vue';
defineProps(['menuList']);
import { useRoute } from 'vue-router';
const route = useRoute();
</script>

<style lang="scss" scoped>
.scrollbar {
  width: 100%;
  height: calc(100vh - $base-menu-logo-height);
  .el-menu {
    border-right: none;
  }
}
</style>
