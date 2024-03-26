import { defineStore } from 'pinia';
import { GET_DARK_MODE, SET_DARK_MODE } from '@/utils/darkMode.ts';
import { GET_THEME_COLOR, SET_THEME_COLOR } from '@/utils/themeColor.ts';

const useLayoutSettingStore = defineStore('SettingStore', {
  state: () => {
    return {
      fold: false, // 是否开启折叠菜单
      refresh: false, // 是否刷新页面
    };
  },
  getters: {},
  actions: {
    setDarkMode: (darkMode: boolean) => {
      // 获取html根节点
      const html = document.documentElement;
      // 判断html标签是否有类名dark
      darkMode ? (html.className = 'dark') : (html.className = '');
      SET_DARK_MODE(darkMode);
    },
    getDarkMode: () => {
      return GET_DARK_MODE();
    },
    setThemeColor(themeColor: string) {
      // 箭头函数里面没有this
      SET_THEME_COLOR(themeColor);
      const html = document.documentElement;
      html.style.setProperty('--el-color-primary', themeColor);
    },
    getThemeColor: (): string => {
      return GET_THEME_COLOR();
    },
  },
});

export default useLayoutSettingStore;
