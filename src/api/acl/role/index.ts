import request from '@/utils/request.ts';
import {
  ReqGetRoleListData,
  ResGetRoleListData,
  ResGetUserRoleData,
} from '@/api/acl/role/type.ts';

const URL_PREFIX = import.meta.env.VITE_PROXY_PREFIX;

enum Api {
  GET_ROLE_LIST = '/admin/acl/role', // /{page}/{limit}
  GET_USER_ROLE = '/admin/acl/role/get', // /{id}
  DELETE_ROLE_LIST = '/admin/acl/role/batchRemove',
  DELETE_ROLE = '/admin/acl/role/remove', // /{id}
  ADD_ROLE = '/admin/acl/role/save',
  UPDATE_ROLE = '/admin/acl/role/update',
}

export const reqGetRoleList = (
  page: number,
  limit: number,
  params: ReqGetRoleListData,
) =>
  request.get<any, ResGetRoleListData>(
    URL_PREFIX + Api.GET_ROLE_LIST + '/' + page + '/' + limit,
    {
      params,
    },
  );

export const reqGetUserRole = (id: number) =>
  request.get<any, ResGetUserRoleData>(
    URL_PREFIX + Api.GET_USER_ROLE + '/' + id,
  );

export const reqDeleteRoleList = (idList: number[]) =>
  request.delete(URL_PREFIX + Api.DELETE_ROLE_LIST, { data: idList });

export const reqDeleteRole = (id: number) =>
  request.delete(URL_PREFIX + Api.DELETE_ROLE + '/' + id);

export const reqAddRole = (data: any) =>
  request.post(URL_PREFIX + Api.ADD_ROLE, data);

export const reqUpdateRole = (data: any) =>
  request.put(URL_PREFIX + Api.UPDATE_ROLE, data);
