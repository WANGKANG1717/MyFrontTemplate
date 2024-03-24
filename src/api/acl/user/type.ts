import { ResponseData } from '@/api';
export interface ReqGetUserListData {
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

export interface ResGetUserListData extends ResponseData {
  data: {
    records: Records;
    total: number;
    size: number;
    current: number;
    pages: number;
  };
}

export interface ResDeleteUserListData extends ResponseData {
  data: string;
}
export interface ReqAssignUserRoleData {
  adminId: number;
  roleId: number;
}
