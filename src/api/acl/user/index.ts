import request from '@/utils/request.ts';
import {
  ReqAssignUserRoleData,
  ResDeleteUserListData,
  ReqGetUserListData,
  ResGetUserListData,
  User,
  ResGetUserRoleListData,
  ReqAssignUserRoleListData,
  ReqGetUserInfoData,
} from '@/api/acl/user/type.ts';
import { ResponseData } from '@/api';

const URL_PREFIX = import.meta.env.VITE_PROXY_PREFIX;

enum Api {
  GET_USER_LIST_URL = '/admin/acl/user', // /admin/acl/user/{page}/{limit}
  ADD_USER = '/admin/acl/user/save',
  UPDATE_USER = '/admin/acl/user/update',
  DELETE_USER = '/admin/acl/user/remove', // /{id}
  DELETE_USER_LIST = '/admin/acl/user/batchRemove',
  GET_USER_ROLE_LIST = '/admin/acl/user/toAssign', // /{adminId}
  ASSIGN_USER_ROLE = '/admin/acl/user/doAssign',
  ASSIGN_USER_ROLE_LIST = '/admin/acl/user/doAssignRole',
  GET_USER_INFO = '/admin/acl/user/get', // /{id}
}

export const reqGetUserList = (
  page: number,
  limit: number,
  params: ReqGetUserListData,
) =>
  request.get<any, ResGetUserListData>(
    URL_PREFIX + Api.GET_USER_LIST_URL + '/' + page + '/' + limit,
    { params },
  );

export const reqAddOrUpdateUser = (data: User) => {
  if (data.id) {
    return request.put<any, any>(URL_PREFIX + Api.UPDATE_USER, data);
  } else {
    return request.post<any, any>(URL_PREFIX + Api.ADD_USER, data);
  }
};

export const reqDeleteUser = (id: number) =>
  request.delete<any, ResDeleteUserListData>(
    URL_PREFIX + Api.DELETE_USER + '/' + id,
  );

export const reqDeleteUserList = (idList: number[]) =>
  request.delete<any, ResDeleteUserListData>(
    URL_PREFIX + Api.DELETE_USER_LIST,
    { data: idList },
  );
export const reqGetUserRoleList = (id: number) =>
  request.get<any, ResGetUserRoleListData>(
    URL_PREFIX + Api.GET_USER_ROLE_LIST + '/' + id,
  );

export const reqAssignUserRole = (params: ReqAssignUserRoleData) =>
  request.post<any, any>(URL_PREFIX + Api.ASSIGN_USER_ROLE, { params });

export const reqAssignUserRoleList = (data: ReqAssignUserRoleListData) =>
  request.post<any, ResponseData>(URL_PREFIX + Api.ASSIGN_USER_ROLE_LIST, data);

export const reqGetUserInfo = (id: number) =>
  request.get<any, ReqGetUserInfoData>(
    URL_PREFIX + Api.GET_USER_INFO + '/' + id,
  );
