<template>
  <div class="logo" v-if="!setting.logoHidden">
    <div class="img-title">
      <img class="img" :src="setting.logo" />
      <div class="title" v-if="!layoutSettingStore.fold">
        {{ setting.title }}
      </div>
    </div>
    <div
      class="msg"
      v-if="!setting.msgHidden"
      v-show="!layoutSettingStore.fold"
    >
      {{ setting.msg }}
    </div>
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
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 15px;

  .img-title {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    .img {
      width: 40px;
      height: 40px;
    }
    .title {
      margin-left: 10px;
      text-align: left;
      width: 100%;
      font-family: '宋体';
      font-size: 25px;
      font-weight: bold;
    }
  }
  .msg {
    margin-left: 10px;
    text-align: center;
    width: 100%;
    font-family: '宋体';
    margin-top: 10px;
    font-size: 15px;
    font-weight: lighter;
  }
}
</style>
