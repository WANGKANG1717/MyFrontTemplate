<template>
  <el-scrollbar class="scrollbar">
    <el-menu
      text-color="white"
      active-text-color="skyblue"
      :default-active="$route.path"
      :collapse="layoutSettingStore.fold"
      :collapse-transition="false"
    >
      <Menu :menuList="menuList" />
    </el-menu>
  </el-scrollbar>
</template>

<script setup lang="ts">
import Menu from './menu/index.vue';
import { useRoute } from 'vue-router';
import useLayoutSettingStore from '@/store/modules/setting';
defineProps(['menuList']);
const $route = useRoute();
const layoutSettingStore = useLayoutSettingStore();
</script>

<script lang="ts">
export default {
  name: 'NavigationBar',
};
</script>

<style lang="scss" scoped>
.scrollbar {
  width: 100%;
  height: calc(100vh - $base-menu-logo-height);
  background-color: $base-menu-scrollbar-background;
  :deep(.el-menu) {
    border-right: none;
    background-color: $base-menu-scrollbar-background;
  }
  :deep(.el-sub-menu__title:hover) {
    background-color: $base-menu-scrollbar-background;
  }
}
</style>
