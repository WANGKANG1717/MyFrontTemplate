import { defineStore } from 'pinia';
import defaultSettings from '@/setting';
import { ref } from 'vue';

const storageSetting__ = localStorage.getItem('layout-setting');
const storageSetting = storageSetting__ ? JSON.parse(storageSetting__) : {};

const useLayoutSettingStore = defineStore('SettingStore', () => {
  const fold = ref(storageSetting.fold || defaultSettings.fold); // 是否开启折叠菜单
  const refresh = ref(false); // 是否刷新页面
  const darkMode = ref(storageSetting.darkMode || defaultSettings.darkMode); // 是否开启暗黑模式
  const themeColor = ref(
    storageSetting.themeColor || defaultSettings.themeColor,
  ); // 主题色
  const setFold = () => {
    fold.value = !fold.value;
    saveSetting();
  };
  const setDarkMode = (darkMode_: boolean) => {
    darkMode.value = darkMode_;
    // 获取html根节点
    const html = document.documentElement;
    // 判断html标签是否有类名dark
    darkMode.value ? (html.className = 'dark') : (html.className = '');
    saveSetting();
  };
  const setThemeColor = (themeColor_: string) => {
    themeColor.value = themeColor_;
    // 箭头函数里面没有this
    const html = document.documentElement;
    html.style.setProperty('--el-color-primary', themeColor.value);
    saveSetting();
  };

  const saveSetting = () => {
    localStorage.setItem(
      'layout-setting',
      JSON.stringify({
        fold: fold.value,
        darkMode: darkMode.value,
        themeColor: themeColor.value,
      }),
    );
  };
  return {
    fold,
    refresh,
    darkMode,
    themeColor,
    setFold,
    setDarkMode,
    setThemeColor,
    saveSetting,
  };
});
export default useLayoutSettingStore;
