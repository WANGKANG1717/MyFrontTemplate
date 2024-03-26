<template>
  <div>
    <el-card>
      <div class="box">
        <img :src="userStore.avatar" class="img" />
        <h3 class="h3">{{ getTime() }}好： {{ userStore.username }}！</h3>
      </div>
    </el-card>
    <SvgIcon
      name="welcome"
      width="500px"
      height="300px"
      class="main-image"
    ></SvgIcon>
  </div>
</template>
<script setup lang="ts">
import useUserStore from '@/store/modules/user.ts';
import getTime from '../../utils/time.ts';

const userStore = useUserStore();
</script>

<style scoped lang="scss">
.box {
  display: flex;
  align-items: center;

  .img {
    width: 150px;
    height: 150px;
    border-radius: 50%;
    margin: 0px 20px;
  }
  .h3 {
    font-size: 30px;
  }
}
.main-image {
  display: flex;
  justify-content: center;
  margin-top: 50px;
}
</style>
