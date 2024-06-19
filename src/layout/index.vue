<template>
  <div class="layout_container">
    <!-- 左侧菜单 -->
    <div
      v-if="setting.showMenu"
      class="layout_slider"
      :class="{ fold: layoutSettingStore.fold }"
    >
      <!-- 图标 -->
      <Logo />
      <!-- 导航栏 -->
      <NavigationBar :menuList="userStore.menuRoutes" />
    </div>
    <!-- 右侧内容 -->
    <div
      class="layout_right"
      :class="{
        fold: layoutSettingStore.fold && setting.showMenu,
        fullWidth: !setting.showMenu,
      }"
    >
      <!-- 顶部导航 -->
      <div class="layout_tabbar"><TabBar /></div>
      <!-- 内容展示区域 -->
      <div class="layout_main">
        <div class="main"><Main /></div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import Logo from './logo/index.vue';
import Main from './main/index.vue';
import TabBar from './tabbar/index.vue';
import NavigationBar from './navigationBar/index.vue';
import useUserStore from '@/store/modules/user';
import useLayoutSettingStore from '@/store/modules/setting';
import setting from '@/setting';

const userStore = useUserStore();
const layoutSettingStore = useLayoutSettingStore();
</script>

<script lang="ts">
export default {
  name: 'Layout',
};
</script>

<style scoped lang="scss">
.layout_container {
  display: flex;
  width: 100vw;
  height: 100vh;
  flex-direction: row;

  .layout_slider {
    height: 100vh;
    width: $base-menu-width;
    background-color: $base-menu-background;
    order: 0;
    transition: all 0.3s;
    color: white;

    &.fold {
      width: $base-menu-fold-width;
    }
  }
  .layout_right {
    order: 1;
    height: 100vh;
    width: calc(100vw - $base-menu-width);
    display: flex;
    flex-direction: column;
    transition: all 0.3s;

    &.fold {
      width: calc(100vw);
    }

    &.fullWidth {
      width: 100vw;
    }

    .layout_tabbar {
      height: $base-layout-tabbar-height;
      width: 100%;
      border-bottom: solid 1px #959ea6;
    }

    .layout_main {
      width: 100%;
      height: calc(100vh - $base-layout-tabbar-height);

      overflow: auto;
      padding: $base_layout_main_padding;
      background-color: $base-layout-main-background;
      .main {
        width: 100%;
        height: 100%;
        background-color: $base-main-area-background;
      }
    }
  }
}
</style>
