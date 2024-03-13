<template>
  <el-button icon="Refresh" circle @click="refresh" />
  <el-button icon="FullScreen" circle />
  <el-button icon="Setting" circle />
  <el-dropdown>
    <div class="el-dropdown-link">
      <img
        src="../../../../public/logo_wk.ico"
        style="width: 30px; height: 30px; margin: 10px"
      />
      <span>admin</span>
    </div>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item>Action 1</el-dropdown-item>
        <el-dropdown-item>Action 2</el-dropdown-item>
        <el-dropdown-item>Action 3</el-dropdown-item>
        <el-dropdown-item disabled>Action 4</el-dropdown-item>
        <el-dropdown-item divided>Action 5</el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<script setup lang="ts">
import useLayoutSettingStore from '@/store/modules/setting';
const layoutSettingStore = useLayoutSettingStore();
const refresh = () => {
  layoutSettingStore.refresh = !layoutSettingStore.refresh;
};
</script>

<script lang="ts">
export default {
  name: 'Setting',
};
</script>

<style lang="scss" scoped>
.el-dropdown-link {
  display: flex;
  align-items: center;
  margin-right: 20px;
  font-size: 17px;
}
</style>
