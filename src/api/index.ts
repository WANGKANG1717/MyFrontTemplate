// 定义全部接口返回数据都拥有的数据类型
export interface ResponseData {
  code: number;
  message: string;
  ok: boolean;
}

export interface ResponseData2 {
  code: number;
  message: string;
  ok: boolean;
  data?: string | null;
}
