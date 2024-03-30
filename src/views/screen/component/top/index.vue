<template>
  <div class="top">
    <div class="left">
      <span class="left-btn" @click="goHome">首页</span>
    </div>
    <div class="center">
      <div class="title">智慧旅游可视化大数据平台</div>
    </div>
    <div class="right">
      <span class="right-btn" @click="goHome">统计报告</span>
      <span class="time">当前时间：{{ time }}</span>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import moment from 'moment';
const time = ref(moment().format('YYYY年MM月D D日 HH:mm:ss'));
let timer = ref(0);
const $router = useRouter();
const goHome = () => {
  $router.push('/home');
};

onMounted(() => {
  timer.value = setInterval(() => {
    time.value = moment().format('YYYY年MM月D D日 HH:mm:ss');
  }, 1000);
});
onUnmounted(() => {
  clearInterval(timer.value);
});
</script>
<style scoped lang="scss">
.top {
  width: 100%;
  height: 100%;
  display: flex;
  .left {
    flex: 1.5;
    background: url(../../images/dataScreen-header-left-bg.png) no-repeat;
    background-size: cover;

    .left-btn {
      width: 150px;
      height: 40px;
      float: right;
      background: url(../../images/dataScreen-header-btn-bg-l.png) no-repeat;
      background-size: cover;
      text-align: center;
      line-height: 40px;
      color: #29fcff;
      font-size: 20px;
    }
  }
  .center {
    flex: 2;

    .title {
      width: 100%;
      height: 74px;
      background: url(../../images/dataScreen-header-center-bg.png) no-repeat;
      background-size: 100% 100% cover;
      text-align: center;
      line-height: 74px;
      color: #29fcff;
      font-size: 30px;
    }
  }
  .right {
    flex: 1.5;
    background: url(../../images/dataScreen-header-right-bg.png) no-repeat;
    background-size: cover;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .right-btn {
      width: 150px;
      height: 40px;
      float: left;
      background: url(../../images/dataScreen-header-btn-bg-r.png) no-repeat;
      background-size: cover;
      text-align: center;
      line-height: 40px;
      color: #29fcff;
      font-size: 20px;
    }

    .time {
      color: #29fcff;
      margin-right: 10px;
    }
  }
}
</style>
