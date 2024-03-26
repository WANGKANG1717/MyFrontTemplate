<template>
  <el-button icon="Refresh" circle @click="refresh" />
  <el-button icon="FullScreen" circle @click="fullScreen" />
  <el-button icon="Setting" circle @click="showSettingDrawer"></el-button>
  <el-dropdown @visible-change="handleVisibleChange">
    <div class="el-dropdown-link">
      <img :src="userStore.avatar" class="avatar" alt="avatar" />
      <span class="el-dropdown-link-text">{{ userStore.username }}</span>
      <el-icon class="el-dropdown-link-arrow">
        <transition name="icon-fade">
          <component
            :is="dropdownVisible ? 'ArrowUp' : 'ArrowDown'"
          ></component>
        </transition>
      </el-icon>
    </div>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item>个人信息</el-dropdown-item>
        <el-dropdown-item @click="logout">退出登录</el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
  <el-drawer title="主题设置" v-model="drawerVisible">
    <template #default>
      <el-form>
        <el-form-item label="主题颜色">
          <el-color-picker
            v-model="themeColor"
            show-alpha
            :predefine="predefineColors"
            @change="setThemeColor"
          />
        </el-form-item>
        <el-form-item label="暗黑模式">
          <el-switch
            v-model="darkMode"
            inline-prompt
            active-icon="Moon"
            inactive-icon="Sunny"
            @change="changeDarkMode"
          />
        </el-form-item>
      </el-form>
    </template>
  </el-drawer>
  <!--  使用el-popover 不好用 -->
  <!--  <el-popover placement="bottom" title="主题设置" :width="300" trigger="click">-->
  <!--    <template #reference>-->
  <!--      <el-button icon="Setting" circle></el-button>-->
  <!--    </template>-->
  <!--    <el-form>-->
  <!--      <el-form-item label="主题颜色">-->
  <!--        <el-color-picker-->
  <!--          v-model="color"-->
  <!--          show-alpha-->
  <!--          :predefine="predefineColors"-->
  <!--        />-->
  <!--      </el-form-item>-->
  <!--      <el-form-item label="暗黑模式">-->
  <!--        <el-switch-->
  <!--          v-model="darkMode"-->
  <!--          inline-prompt-->
  <!--          active-icon="Moon"-->
  <!--          inactive-icon="Sunny"-->
  <!--          @change="changeDarkMode"-->
  <!--        />-->
  <!--      </el-form-item>-->
  <!--    </el-form>-->
  <!--  </el-popover>-->
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { ElNotification } from 'element-plus';
import useLayoutSettingStore from '@/store/modules/setting';
import useUserStore from '@/store/modules/user';
import { GET_THEME_COLOR } from '@/utils/themeColor.ts';

const $router = useRouter();
const $route = useRoute();
const layoutSettingStore = useLayoutSettingStore();
const userStore = useUserStore();

// 退出登录
const logout = async () => {
  // 三件事 1. 发请求告诉服务器退出登录 2. 清除本地的token 3. 跳转到登录页面
  try {
    await userStore.logout();
  } catch (error) {
    ElNotification({
      type: 'error',
      message: error as string,
    });
  }
  $router.push({ path: '/login', query: { redirect: $route.path } });
};

// 刷新页面
const refresh = () => {
  layoutSettingStore.refresh = !layoutSettingStore.refresh;
};
// 全屏
const fullScreen = () => {
  // Dom对象的一个属性，表示当前是否处于全屏状态
  let full = document.fullscreenElement;
  if (!full) {
    // 进入全屏
    document.documentElement.requestFullscreen();
  } else {
    // 退出全屏
    document.exitFullscreen();
  }
};

// 下拉菜单 控制箭头方向
const dropdownVisible = ref(false);
const handleVisibleChange = (val: boolean) => {
  dropdownVisible.value = val;
};

//
const drawerVisible = ref(false);
const showSettingDrawer = () => {
  drawerVisible.value = true;
};

// 设置主题颜色
const themeColor = ref('#409eff');
const predefineColors = ref([
  '#409eff',
  '#ff4500',
  '#ff8c00',
  '#ffd700',
  '#90ee90',
  '#00ced1',
  '#1e90ff',
  '#c71585',
  '#c7158577',
]);

onMounted(() => {
  themeColor.value = GET_THEME_COLOR();
  if (themeColor.value) {
    layoutSettingStore.setThemeColor(themeColor.value);
  }
});

const setThemeColor = () => {
  layoutSettingStore.setThemeColor(themeColor.value);
  drawerVisible.value = false;
};

// 暗黑模式相关变量和方法
const darkMode = ref(false);
onMounted(() => {
  darkMode.value = layoutSettingStore.getDarkMode();
  layoutSettingStore.setDarkMode(darkMode.value);
});
const changeDarkMode = () => {
  layoutSettingStore.setDarkMode(darkMode.value);
};
</script>

<script lang="ts">
export default {
  name: 'Setting',
};
</script>

<style lang="scss" scoped>
$icon-size: 35px;
$margin-left: 12px;

.el-button {
  width: $icon-size;
  height: $icon-size;
  // margin-left: $margin-left;
}
.el-dropdown-link {
  display: flex;
  align-items: center;
  margin-right: 20px;
  font-size: 17px;

  .avatar {
    width: $icon-size;
    height: $icon-size;
    margin-left: $margin-left;
    border-radius: 50%;
  }

  .el-dropdown-link-text {
    font-size: 17px;
    margin-left: $margin-left;
  }
  .el-dropdown-link-arrow {
    margin-left: 5px;
    font-size: 20px;
  }

  // 定义动画效果
  .icon-fade-enter-from {
    opacity: 0;
    transform: scale(0);
  }
  .icon-fade-enter-active {
    transition: all 0.2s;
  }
  .icon-fade-enter-to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
