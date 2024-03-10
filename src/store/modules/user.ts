import { loginForm } from './../../api/user/type';

// 创建用户相关的小仓库
import { defineStore } from 'pinia';
const useUserStore = defineStore('User', {
  state: () => {
    return {};
  },
  getters: {},
  actions: {
    userLogin(loginForm: loginForm) {
      console.log('user login', loginForm);
    },
  },
});

export default useUserStore;
