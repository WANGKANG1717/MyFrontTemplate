<template>
  <router-view v-slot="{ Component }">
    <!-- 用来实现页面切换的动画效果 -->
    <transition name="fade">
      <component :is="Component" />
    </transition>
  </router-view>
</template>

<script setup lang="ts"></script>

<script lang="ts">
export default {
  name: 'Main1',
};
</script>

<style lang="scss" scoped>
// 定义动画效果
.fade-enter-from {
  opacity: 0;
  transform: scale(0);
}
.fade-enter-active {
  transition: all 0.3s;
}
.fade-enter-to {
  opacity: 1;
  transform: scale(1);
}
</style>
