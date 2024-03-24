import { ResponseData } from '@/api';

export interface ReqGetRoleListData {
  roleName: string;
}

export interface Role {
  createTime?: string;
  id?: number;
  remark: string;
  roleName: string;
  updateTime?: string;
}

export interface RoleRecords {
  records: Role[];
  total: number;
  size: number;
  current: number;
  orders: [];
  optimizeCountSql: boolean;
  hitCount: boolean;
  countId?: number;
  maxLimit: number;
  searchCount: boolean;
  pages: number;
}

export interface ResGetRoleListData extends ResponseData {
  data: RoleRecords;
}

export interface ResGetUserRoleData extends ResponseData {
  data: Role;
}

export interface ReqAddOrUpdateRoleData {
  id?: number;
  remark: string;
  roleName: string;
}

export interface ResAddOrUpdateRoleData extends ResponseData {
  data?: string;
}
