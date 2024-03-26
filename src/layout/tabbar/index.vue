<template>
  <div class="tabbar">
    <div class="tabbar-left"><Breadcrumb /></div>
    <div class="tabbar-right"><Setting /></div>
  </div>
</template>

<script setup lang="ts">
import Breadcrumb from './breadcrumb/index.vue';
import Setting from './setting/index.vue';
</script>

<script lang="ts">
export default {
  name: 'Tabbar',
};
</script>

<style lang="scss" scoped>
.tabbar {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: space-between;
  //background-image: linear-gradient(to right, white, rgb(247, 247, 247), white);

  .tabbar-left {
    display: flex;
    align-items: center;
  }
  .tabbar-right {
    display: flex;
    align-items: center;
  }
}
</style>
