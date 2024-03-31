<template>
  <Card title="男女比例">
    <template #content>
      <div class="sex">
        <div class="sex-icon">
          <div class="man">
            <img src="../../images/man.png" alt="" />
          </div>
          <div class="woman">
            <img src="../../images/woman.png" alt="" />
          </div>
        </div>
      </div>
      <div class="rate">
        <p>男士45%</p>
        <p>女士55%</p>
      </div>
      <div ref="chartsRef" class="charts"></div>
    </template>
  </Card>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import Card from '../card/index.vue';
import * as echarts from 'echarts';
const chartsRef = ref(null);

onMounted(() => {
  const myCharts = echarts.init(chartsRef.value);
  const option = {
    title: {
      text: '男女比例',
      left: '40%',
      textStyle: {
        color: 'skyblue',
      },
    },
    xAxis: {
      type: 'category',
      data: ['男', '女'],
    },
    yAxis: {},
    series: [
      {
        type: 'bar',
        data: [10],
      },
    ],
    grid: {
      left: 0,
      right: 0,
      bottom: 0,
      top: 0,
    },
  };
  myCharts.setOption(option);
});
</script>

<style scoped lang="scss">
.sex {
  display: flex;
  align-items: center;
  flex-direction: column;
  width: 100%;

  .sex-icon {
    display: flex;
    align-items: center;
    .man {
      margin-right: 50px;
      margin-top: 50px;
      height: 115px;
      width: 115px;
      background: url(../../images//man-bg.png);
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .woman {
      margin-top: 50px;
      height: 115px;
      width: 115px;
      background: url(../../images//woman-bg.png);
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
}
.rate {
  width: 450px;
  margin-top: 10px;
  display: flex;
  justify-content: space-between;
  color: white;
  font-size: 18px;
}
.charts {
  width: 100%;
  height: 100%;
}
</style>
