// 登录接口需要携带参数ts类型
export interface loginForm {
  username: string;
  password: string;
}

interface DataType {
  token?: string;
  message?: string;
}
// 登录接口返回数据类型
export interface loginResponseData {
  code: number;
  data: DataType;
}
interface userInfo {
  userId: number;
  avatar: string;
  username: string;
  password: string;
  desc: string;
  roles: string[];
  buttons: string[];
  routes: string[];
  token: string;
}

interface user {
  checkUser: userInfo;
}

interface userInfoType {
  code: number;
  data: user;
}

// 定义服务器返回用户信息相关的数据类型
export interface userResponseData {
  code: number;
  data: userInfoType;
}
