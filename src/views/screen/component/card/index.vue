<template>
  <div class="box">
    <div class="top">
      <div class="title">{{ title }}</div>
      <p class="bg"></p>
      <slot name="top-right"></slot>
    </div>
    <div class="content">
      <slot name="content"></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  title: {
    type: String,
    default: 'title',
  },
});
</script>

<style scoped lang="scss">
.box {
  width: 100%;
  background: url(../../images//dataScreen-main-lb.png) no-repeat;
  background-size: 100% 100%;
  margin-top: 10px;
  display: flex;
  flex-direction: column;

  .top {
    width: 100%;
    .title {
      color: white;
      font-size: 25px;
      margin-left: 20px;
    }

    .bg {
      width: 68px;
      height: 7px;
      background: url(../../images//dataScreen-title.png);
      background-size: 100% 100%;
      margin-top: 10px;
      margin-left: 20px;
    }
    .content {
      width: 100%;
      height: 100%;
    }
  }
}
</style>
