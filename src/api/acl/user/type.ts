import { ResponseData } from '@/api';
export interface GetUserListReqData {
  username: string;
  name: string;
}

export interface User {
  id?: number;
  createTime?: string;
  updateTime?: string;
  username?: string;
  password?: string;
  name?: string;
  phone?: string;
  roleName?: string;
}

export type Records = User[];

export interface GetUserListResData extends ResponseData {
  data: {
    records: Records;
    total: number;
    size: number;
    current: number;
    pages: number;
  };
}

export interface DeleteUserListResData extends ResponseData {
  data: string;
}
