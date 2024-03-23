<template>
  <div class="box">
    <img
      src="../../assets/images/error_images/404.png"
      alt="404"
      @click="goHome"
    />
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

const $router = useRouter();
const goHome = () => {
  $router.push('/home');
};
</script>

<style scoped lang="scss">
.box {
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
