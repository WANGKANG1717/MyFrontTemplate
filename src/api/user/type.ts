// 定义用户相关数据类型

export interface LoginFormData {
  username: string;
  password: string;
}

// 定义全部接口返回数据都拥有的数据类型
export interface ResponseData {
  code: number;
  message: string;
  ok: boolean;
}

// 定义登录接口返回数据类型
export interface LoginResponseData extends ResponseData {
  data: string;
}

// 定义用户信息接口返回数据类型
export interface UserInfoResponseData extends ResponseData {
  data: {
    name: string;
    avatar: string;
    routes: string[];
    roles: string[];
    buttons: string[];
  };
}
