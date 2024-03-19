import type { RouteRecordRaw } from 'vue-router';

// 定义小仓库数据state的类型
export interface UserState {
  token: string | null;
  // menuRoutes: RouteRecordRaw[];
  menuRoutes: any[];
  username: string | null;
  avatar: string | null;
  routes: any[];
  buttons: any[];
  roles: any[];
}
