import { ResponseData } from '@/api';
import { Role } from '@/api/acl/role/type.ts';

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

export interface UserRoleListData {
  allRolesList: Role[];
  assignRoles: Role[];
}

export interface ResGetUserRoleListData extends ResponseData {
  data: UserRoleListData;
}

export interface ReqAssignUserRoleListData {
  roleIdList: number[];
  userId: number;
}

export interface ReqGetUserInfoData extends ResponseData {
  data: User;
}
