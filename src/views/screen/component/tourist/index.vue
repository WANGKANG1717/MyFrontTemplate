<template>
  <Card title="实时游客统计">
    <template #top-right>
      <p class="right">
        可预约总量
        <span>999000</span>
        人
      </p>
    </template>
    <template #content>
      <div class="number">
        <span v-for="(item, index) in people" :key="index">{{ item }}</span>
      </div>
      <div ref="chartsRef" class="charts"></div>
    </template>
  </Card>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import * as echarts from 'echarts';
import 'echarts-liquidfill'; // 引入 liquidfill 组件
import Card from '../card/index.vue';

const chartsRef = ref(null);
const people = ref('216908人');

onMounted(() => {
  const myChart = echarts.init(chartsRef.value);
  myChart.setOption({
    series: {
      type: 'liquidFill',
      data: [0.6, 0.4, 0.2],
      radius: '90%',
    },
  });
});
</script>

<style scoped lang="scss">
.right {
  float: right;
  color: white;
  margin-right: 20px;
  span {
    color: yellowgreen;
  }
}
.number {
  width: 100%;
  margin-top: 30px;
  display: flex;
  padding: 10px;

  span {
    flex: 1;
    height: 40px;
    text-align: center;
    line-height: 40px;
    background: url(../../images/total.png) no-repeat;
    background-size: 100% 100%;
    color: #29fcff;
    font-size: 25px;
  }
}
.charts {
  width: 100%;
  height: 250px;
}
</style>
