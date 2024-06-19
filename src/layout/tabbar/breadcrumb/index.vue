<template>
  <!-- <el-icon @click="handleClick" style="margin: 0px 20px; font-size: 22px">
    <component :is="layoutSettingStore.fold ? 'Expand' : 'Fold'"></component>
  </el-icon> -->
  <el-button
    @click="handleClick"
    :icon="layoutSettingStore.fold ? 'Expand' : 'Fold'"
    class="layout-fold-btn"
    v-if="setting.showFoldMenu && setting.foldMenuPos === 'outside'"
  />
  <el-breadcrumb separator-icon="ArrowRight">
    <!-- 智慧显示拥有title的路由 -->
    <el-breadcrumb-item
      v-for="(item, index) in $route.matched"
      :key="index"
      :to="{ path: item.path }"
      v-show="item.meta.title"
    >
      <span v-if="item.meta.icon">
        <el-icon class="breadcrumb-icon">
          <component :is="item.meta.icon"></component>
        </el-icon>
      </span>
      <span class="breadcrumb-title">{{ item.meta.title }}</span>
    </el-breadcrumb-item>
  </el-breadcrumb>
</template>

<script setup lang="ts">
import useLayoutSettingStore from '@/store/modules/setting';
import { useRoute } from 'vue-router';
import setting from '@/setting';
const layoutSettingStore = useLayoutSettingStore();
const handleClick = () => {
  layoutSettingStore.fold = !layoutSettingStore.fold;
  layoutSettingStore.saveSetting();
};

const $route = useRoute();
</script>

<script lang="ts">
export default {
  name: 'Breadcrumb',
};
</script>

<style scoped>
.layout-fold-btn {
  margin: 0px 20px 0px 10px;
  padding: 0px;
  font-size: 22px;
  width: 40px;
  height: 40px;
  border: none;
  background-color: transparent;
}
.breadcrumb-icon {
  margin-left: 10px;
}
.breadcrumb-title {
  font-size: 15px;
}
</style>
