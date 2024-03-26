import { defineStore } from 'pinia';
import { GET_DARK_MODE, SET_DARK_MODE } from '@/utils/darkMode.ts';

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
  },
});

export default useLayoutSettingStore;
