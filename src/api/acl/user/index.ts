import request from '@/utils/request.ts';
import { GetUserListResData, User } from '@/api/acl/user/type.ts';

const URL_PREFIX = import.meta.env.VITE_PROXY_PREFIX;
enum Api {
  GET_USER_LIST_URL = '/admin/acl/user', // /admin/acl/user/{page}/{limit}
  ADD_USER = '/admin/acl/user/save',
  UPDATE_USER = '/admin/acl/user/update',
}

export const reqGetUserList = (page: number, limit: number) =>
  request.get<any, GetUserListResData>(
    URL_PREFIX + Api.GET_USER_LIST_URL + '/' + page + '/' + limit,
  );

export const reqAddOrUpdateUser = (data: User) => {
  if (data.id) {
    return request.put<any, any>(URL_PREFIX + Api.UPDATE_USER, data);
  } else {
    return request.post<any, any>(URL_PREFIX + Api.ADD_USER, data);
  }
};
