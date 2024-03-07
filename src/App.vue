<template>
  <div>
    <el-button type="primary" :icon="Edit">Hello World</el-button>
    <Test />
  </div>
</template>

<script setup lang="ts">
import { Edit } from '@element-plus/icons-vue';
import request from '@/utils/request';
import Test from '@/components/Test.vue';
import { onMounted } from 'vue';

// 测试request
onMounted(() => {
  request({
    url: '/user/login',
    method: 'post',
    data: {
      username: 'admin',
      password: '111111',
    },
  }).then(
    (res) => {
      console.log(res);
    },
    (err) => {
      console.log(err);
    },
  );
});
</script>

<style scoped></style>
