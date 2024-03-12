<template>
  <div class="logo" v-if="!setting.logoHidden">
    <img class="img" :src="setting.logo" />
    <p v-if="!layoutSettingStore.fold">{{ setting.title }}</p>
  </div>
</template>

<script setup lang="ts">
import setting from '@/setting';
import useLayoutSettingStore from '@/store/modules/setting';
const layoutSettingStore = useLayoutSettingStore();
</script>

<script lang="ts">
export default {
  name: 'Logo',
};
</script>

<style lang="scss" scoped>
.logo {
  width: 100%;
  height: $base-menu-logo-height;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 5px;
  .img {
    width: 40px;
    height: 40px;
  }
  p {
    font-size: $base-logo-title-fontSize;
    margin-left: 10px;
    word-wrap: break-word; // title过长自动换行
    // overflow-wrap: break-word;
  }
}
</style>
