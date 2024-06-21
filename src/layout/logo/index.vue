<template>
  <div class="logo" v-if="!setting.logoHidden">
    <div class="logo-content" v-if="!layoutSettingStore.fold">
      <div class="logo-title">
        <img class="img" :src="setting.logo" />
        <div class="title">
          {{ setting.title }}
        </div>
      </div>
      <div class="msg" v-if="setting.msg">
        {{ setting.msg }}
      </div>
    </div>
    <el-button
      v-if="setting.foldMenuPos === 'inside' && setting.showFoldMenu"
      @click="handleClick"
      :icon="layoutSettingStore.fold ? 'Expand' : 'Fold'"
      class="layout-fold-btn"
    />
  </div>
</template>

<script setup lang="ts">
import setting from '@/setting';
import useLayoutSettingStore from '@/store/modules/setting';
const layoutSettingStore = useLayoutSettingStore();
const handleClick = () => {
  layoutSettingStore.fold = !layoutSettingStore.fold;
};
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
  flex-direction: row;
  align-items: center;
  justify-content: right;
  padding: 15px;

  .logo-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;

    .logo-title {
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      .img {
        width: 40px;
        height: 40px;
      }
      .title {
        margin-left: 10px;
        text-align: left;
        width: 100%;
        font-family: '宋体';
        font-size: 27px;
        font-weight: bold;
      }
    }
    .msg {
      text-align: left;
      width: 100%;
      font-family: '宋体';
      font-size: 15px;
      font-weight: lighter;
      text-align: center;
    }
  }

  .layout-fold-btn {
    // margin: 0px 20px 0px 0px;
    padding: 0px;
    font-size: 30px;
    width: 40px;
    height: 40px;
    border: none;
    background-color: transparent;
    color: $base-fold-button-background;
  }
}
</style>
