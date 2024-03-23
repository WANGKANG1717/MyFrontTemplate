// 定义用户相关数据类型
import { ResponseData } from '@/api';
export interface LoginFormData {
  username: string;
  password: string;
}

// 定义登录接口返回数据类型
export interface LoginResponseData extends ResponseData {
  data: string;
}

// 定义用户信息接口返回数据类型
export interface UserInfoResponseData extends ResponseData {
  data: {
    username: string;
    name: string;
    avatar: string;
    routes: string[];
    roles: string[];
    buttons: string[];
  };
}
