<template>
  <template v-for="item in menuList" :key="item.path">
    <!-- 没有子路由 -->
    <el-menu-item
      v-if="!item.children && !item.meta.hidden"
      :index="item.path"
      @click="goRouter"
    >
      <el-icon>
        <component :is="item.meta.icon"></component>
      </el-icon>
      <template #title>
        <span>{{ item.meta.title }}</span>
      </template>
    </el-menu-item>
    <!-- 只有一个子路由 -->
    <el-menu-item
      v-if="
        item.children &&
        item.children.length === 1 &&
        !item.meta.hidden &&
        !item.children[0].meta.hidden
      "
      :index="item.children[0].path"
      @click="goRouter"
    >
      <el-icon>
        <component :is="item.children[0].meta.icon"></component>
      </el-icon>
      <template #title>
        <span>{{ item.children[0].meta.title }}</span>
      </template>
    </el-menu-item>
    <!-- 有多个子路由 -->
    <el-sub-menu
      v-if="item.children && item.children.length > 1 && !item.meta.hidden"
      :index="item.path"
    >
      <template #title>
        <el-icon>
          <component :is="item.meta.icon"></component>
        </el-icon>
        <span>{{ item.meta.title }}</span>
      </template>
      <Menu1 :menuList="item.children"></Menu1>
    </el-sub-menu>
  </template>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

defineProps(['menuList']);
const $router = useRouter();
const goRouter = (vc: any) => {
  $router.push(vc.index);
};
</script>

<script lang="ts">
export default {
  name: 'Menu1',
};
</script>

<style lang="scss" scoped>
.el-menu-item {
  background-color: $base-menu-scrollbar-background;
}
</style>
