import { ResponseData } from '@/api';

export interface Permission {
  id: number;
  createTime: string;
  updateTime: string;
  pid: number;
  name: string;
  code: string;
  toCode: number;
  type: number;
  status: number;
  level: number;
  select: boolean;
  children: Permission[];
}
export interface ResGetAllPermissionData extends ResponseData {
  data: Permission[];
}

export interface ReqAssignPermissionData {
  permissionId: number;
  roleId: number;
}

export interface ReqAssignPermissionListData {
  permissionIdList: number[];
  roleId: number;
}

export interface ReqAddOrUpdatePermissionData {
  id?: number; // id
  pid: number; // 对应的已有数据的菜单id
  level: number; // 层级
  name: string; // 菜单名字
  code: string; // 菜单路由
}
