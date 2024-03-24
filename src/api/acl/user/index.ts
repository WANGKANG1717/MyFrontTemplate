import request from '@/utils/request.ts';
import {
  DeleteUserListResData,
  GetUserListReqData,
  GetUserListResData,
  User,
} from '@/api/acl/user/type.ts';

const URL_PREFIX = import.meta.env.VITE_PROXY_PREFIX;

enum Api {
  GET_USER_LIST_URL = '/admin/acl/user', // /admin/acl/user/{page}/{limit}
  ADD_USER = '/admin/acl/user/save',
  UPDATE_USER = '/admin/acl/user/update',
  DELETE_USER = '/admin/acl/user/remove', // /{id}
  DELETE_USER_LIST = '/admin/acl/user/batchRemove',
}

export const reqGetUserList = (
  page: number,
  limit: number,
  params: GetUserListReqData,
) =>
  request.get<any, GetUserListResData>(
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
  request.delete<any, DeleteUserListResData>(
    URL_PREFIX + Api.DELETE_USER + '/' + id,
  );

export const reqDeleteUserList = (data: number[]) =>
  request.delete<any, DeleteUserListResData>(
    URL_PREFIX + Api.DELETE_USER_LIST,
    { data },
  );
