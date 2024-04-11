import request from '@/utils/request.ts';
import {
  ReqAddOrUpdateRoleData,
  ReqGetRoleListData,
  ResGetRoleListData,
  ResGetUserRoleData,
  ResAddOrUpdateRoleData,
} from '@/api/acl/role/type.ts';
import { ResponseData } from '@/api';

enum Api {
  GET_ROLE_LIST = '/admin/acl/role', // /{page}/{limit}
  GET_ROLE_INFO = '/admin/acl/role/get', // /{id}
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
    Api.GET_ROLE_LIST + '/' + page + '/' + limit,
    {
      params,
    },
  );

export const reqGetRoleInfo = (id: number) =>
  request.get<any, ResGetUserRoleData>(Api.GET_ROLE_INFO + '/' + id);

export const reqDeleteRoleList = (idList: number[]) =>
  request.delete<any, ResponseData>(Api.DELETE_ROLE_LIST, {
    data: idList,
  });

export const reqDeleteRole = (id: number) =>
  request.delete<any, ResponseData>(Api.DELETE_ROLE + '/' + id);

export const reqAddOrUpdateRole = (data: ReqAddOrUpdateRoleData) => {
  if (!data.id) {
    return request.post<any, ResAddOrUpdateRoleData>(Api.ADD_ROLE, data);
  } else {
    return request.put<any, ResAddOrUpdateRoleData>(Api.UPDATE_ROLE, data);
  }
};
