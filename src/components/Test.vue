<!-- 
# @date: 2024-03-07 10:50:47
# @author: WangKang
# @blog: 
# @filepath: src\components\Test.vue
# @description: This is a test component.
# Copyright 2023 WANGKANG, All Rights Reserved.
-->

<template>
  <div>
    <h1>This is a test component.</h1>
    <svg width="100" height="100">
      <use xlink:href="#icon-test" fill="red"></use>
    </svg>
    <svg>
      <use xlink:href="#icon-test2" fill="yellow"></use>
    </svg>
    <SvgIcon name="test2" color="green" width="500" height="500" />
    <SvgIcon name="test" color="blue" width="500" height="500" />
    <h1 class="test">hahhahaha</h1>
  </div>
</template>

<script setup lang="ts"></script>

<style lang="scss" scoped>
.test {
  color: $color;
}
</style>
