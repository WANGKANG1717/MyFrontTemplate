<template>
  <router-view v-slot="{ Component }">
    <!-- 用来实现页面切换的动画效果 -->
    <transition name="fade" mode="out-in">
      <component :is="Component" v-if="flag" />
    </transition>
  </router-view>
</template>

<script setup lang="ts">
import useLayoutSettingStore from '@/store/modules/setting';
import { watch, ref, nextTick } from 'vue';
const layoutSettingStore = useLayoutSettingStore();

// 控制当前组件是否销毁重建
const flag = ref(true);

// 监听仓库内部数据refresh是否发生变化，如果变化则刷新页面
watch(
  () => layoutSettingStore.refresh,
  () => {
    flag.value = false;
    nextTick(() => {
      flag.value = true;
    });
  },
);
</script>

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

.fade-leave-from {
  opacity: 1;
  transform: scale(1);
}
.fade-leave-active {
  transition: all 0.3s;
}
.fade-leave-to {
  opacity: 0;
  transform: scale(0);
}
</style>
