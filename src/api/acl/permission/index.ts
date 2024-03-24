import request from '@/utils/request.ts';

const URL_PREFIX = import.meta.env.VITE_PROXY_PREFIX;

enum Api {
  GET_ALL_PERMISSION = '/admin/acl/permission',
  ASSIGN_PERMISSION = '/admin/acl/permission/doAssign',
  ASSIGN_PERMISSION_LIST = '/admin/acl/permission/doAssignAcl',
  REMOVE_PERMISSION = '/admin/acl/permission/remove', // /{id}
  ADD_PERMISSION = '/admin/acl/permission/save',
  GET_ROLE_PERMISSION = '/admin/acl/permission/toAssign', // /{roleId}
  UPDATE_PERMISSION = '/admin/acl/permission/update',
}

export const reqGetAllPermission = () =>
  request.get<any, any>(URL_PREFIX + Api.GET_ALL_PERMISSION);

export const reqAssignPermission = (params: any) =>
  request.post<any, any>(URL_PREFIX + Api.ASSIGN_PERMISSION, { params });

export const reqAssignPermissionList = (data: any) =>
  request.post<any, any>(URL_PREFIX + Api.ASSIGN_PERMISSION_LIST, data);

export const reqRemovePermission = (id: number) =>
  request.delete<any, any>(URL_PREFIX + Api.REMOVE_PERMISSION + '/' + id);

export const reqAddPermission = (data: any) =>
  request.post<any, any>(URL_PREFIX + Api.ADD_PERMISSION, data);

export const reqGetRolePermission = (roleId: any) =>
  request.get<any, any>(URL_PREFIX + Api.GET_ROLE_PERMISSION + '/' + roleId);

export const reqUpdatePermission = (data: any) =>
  request.put<any, any>(URL_PREFIX + Api.UPDATE_PERMISSION, data);
