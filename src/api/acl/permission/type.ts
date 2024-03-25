import { ResponseData } from '@/api';

export interface Permission {
  id: number;
  createTime: string;
  updateTime: string;
  pid: number;
  name: string;
  code: number;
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
