<template>
  <div class="layout_container">
    <!-- 左侧菜单 -->
    <!-- :class="{ fold: useSeet.fold ? true : false }" -->
    <div class="layout_slider">
      <!-- 图标 -->
      <logo class="logo"></logo>
      <!-- 导航栏 -->
      <el-scrollbar class="scrollbar">
        <el-menu class="menu" background-color="#001529" text-color="#959ea6">
          <!-- <Menu :menuList="useStore.menuRoute"></Menu> -->
        </el-menu>
      </el-scrollbar>
    </div>
    <!-- 右侧内容 -->
    <div class="layout_right">
      <!-- 顶部导航 -->
      <div class="layout_tabbar">222</div>
      <!-- 内容展示区域 -->
      <div class="layout_main">
        <div class="main">333</div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// import logo from '@/layout/logo/logo.vue';
// import Menu from '@/layout/menu/menu.vue';
// import Main from '@/layout/main/index.vue';
// import tabba from '@/layout/tabba/tabba.vue';
// import { useCounterStore } from '@/stores/counter';

// import { SettingStore } from '@/stores/SettingStore';

// let useStore = useCounterStore();
// let useSeet = SettingStore();
</script>

<style scoped lang="scss">
.menu {
  border: 0px;
}
.layout_container {
  display: flex;
  width: 100vw;
  height: 100vh;
  background: red;
  flex-direction: row;

  .layout_slider {
    height: 100vh;
    width: $base-menu-width;
    min-width: $base-menu-min-width;
    background-color: $base-menu-background;
    order: 0;
    transition: all 0.3s;
    color: #959ea6;
    .scrollbar {
      width: 100%;
      height: calc(100vh - $base-menu-logo-height);
    }
    &.fold {
      width: $base-menu-min-width;
    }
    .logo {
      left: 40px;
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
      width: calc(100vw - $base-menu-min-width);
    }

    .layout_tabbar {
      height: $base-layout-tabbar-height;
      min-height: $base-layout-tabbar-min-height;
      width: 100%;
      border-bottom: solid 1px #959ea6;
    }

    .layout_main {
      width: 100%;
      height: calc(100vh - $base-layout-tabbar-height);

      overflow: auto;
      padding: 20px;
      .main {
        width: 100%;
      }
    }
  }
}
</style>
