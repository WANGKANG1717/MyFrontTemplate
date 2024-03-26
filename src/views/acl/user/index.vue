<template>
  <div>
    <el-card class="el-card-top">
      <el-form :inline="true" class="el-form-top">
        <div>
          <el-form-item label="用户名：">
            <el-input
              placeholder="请输入用户名"
              v-model="searchParams.username"
              class="el-form-input"
            ></el-input>
          </el-form-item>
          <el-form-item label="用户昵称：">
            <el-input
              placeholder="请输入用户名"
              v-model="searchParams.name"
              class="el-form-input"
            ></el-input>
          </el-form-item>
        </div>
        <el-form-item>
          <el-button type="primary" @click="search" icon="Search">
            搜索
          </el-button>
          <el-button type="primary" @click="resetForm" icon="Refresh">
            重置
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>
    <el-card>
      <el-button
        type="primary"
        @click="showAddDrawer()"
        icon="Plus"
        v-has="'btn.User.add'"
      >
        添加
      </el-button>
      <el-button
        type="danger"
        @click="deleteUserList"
        icon="Delete"
        v-has="'btn.User.remove'"
      >
        批量删除
      </el-button>
      <el-table
        border
        style="margin: 10px 0"
        :data="userList"
        ref="userTableRef"
        v-loading="loadingTable"
      >
        <el-table-column type="selection"></el-table-column>
        <el-table-column label="#" width="50" type="index"></el-table-column>
        <el-table-column label="id" align="center" prop="id"></el-table-column>
        <el-table-column
          label="用户名"
          align="center"
          prop="username"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          label="昵称"
          align="center"
          prop="name"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          label="用户角色"
          align="center"
          prop="roleName"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          label="创建时间"
          align="center"
          prop="createTime"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          label="更新时间"
          align="center"
          prop="updateTime"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column label="操作" width="270px" align="center">
          <template #default="{ row }">
            <el-button
              type="primary"
              size="small"
              icon="User"
              @click="setRole(row)"
              v-has="'btn.User.assgin'"
            >
              分配角色
            </el-button>
            <el-button
              type="primary"
              size="small"
              icon="Edit"
              @click="showUpdateDrawer(row)"
              v-has="'btn.User.update'"
            >
              编辑
            </el-button>
            <el-popconfirm
              :title="`你确定删除 ${row.username} 吗？`"
              @confirm="deleteuser(row)"
            >
              <template #reference>
                <el-button
                  type="danger"
                  size="small"
                  icon="Delete"
                  v-has="'btn.User.remove'"
                >
                  删除
                </el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        v-model:current-page="pageCurrent"
        v-model:page-size="pageSize"
        :page-sizes="[5, 10, 20, 40]"
        :backgroun="true"
        layout="total, sizes, prev, pager, next, ->, jumper"
        :total="pageTotal"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      ></el-pagination>
      <!--   添加或者修改用户角色   -->
      <el-drawer v-model="drawerVisible1" :title="drawerTitle1">
        <template #default>
          <div>
            <el-form
              label-width="80px"
              :model="userForm"
              :rules="userFormRules"
              ref="userFormRef"
            >
              <el-form-item label="用户名" prop="username">
                <el-input
                  placeholder="请输入用户名字"
                  v-model="userForm.username"
                ></el-input>
              </el-form-item>
              <el-form-item label="昵称" prop="name">
                <el-input
                  placeholder="请输入用户名称"
                  v-model="userForm.name"
                ></el-input>
              </el-form-item>
              <el-form-item
                label="用户密码"
                prop="password"
                v-if="!userForm.id"
              >
                <el-input
                  placeholder="请输入用户密码"
                  v-model="userForm.password"
                ></el-input>
              </el-form-item>
            </el-form>
          </div>
        </template>
        <template #footer>
          <div style="flex: auto">
            <el-button @click="cancelClick">取消</el-button>
            <el-button type="primary" @click="saveUser">保存</el-button>
          </div>
        </template>
      </el-drawer>
      <!--    分配角色   -->
      <el-drawer title="分配角色" v-model="drawerVisible2">
        <template #default>
          <el-form label-width="80px">
            <el-form-item label="用户名：">
              <el-input
                v-model="addRoleUser.username"
                :disabled="true"
              ></el-input>
            </el-form-item>
            <el-form-item label="角色列表">
              <el-checkbox
                v-model="checkAllRole"
                :indeterminate="isIndeterminateRole"
                @change="handleCheckAllRoleChange"
                style="margin-right: 100%"
              >
                全选
              </el-checkbox>
              <el-checkbox-group
                v-model="checkedRole"
                @change="handleCheckedRoleChange"
              >
                <el-checkbox
                  v-for="(role, index) in allRole"
                  :label="role"
                  :key="index"
                  :value="role"
                >
                  {{ role.roleName }}
                </el-checkbox>
              </el-checkbox-group>
            </el-form-item>
          </el-form>
        </template>
        <template #footer>
          <div style="flex: auto">
            <el-button @click="cancelClickRole">取消</el-button>
            <el-button type="primary" @click="saveRole">保存</el-button>
          </div>
        </template>
      </el-drawer>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { Ref, ref, onMounted, nextTick } from 'vue';
import {
  reqAddOrUpdateUser,
  reqAssignUserRoleList,
  reqDeleteUser,
  reqDeleteUserList,
  reqGetUserInfo,
  reqGetUserList,
  reqGetUserRoleList,
} from '@/api/acl/user';
import { ElNotification } from 'element-plus';
import {
  ResDeleteUserListData,
  ReqGetUserListData,
  ResGetUserListData,
  Records,
  User,
  ResGetUserRoleListData,
  ReqGetUserInfoData,
} from '@/api/acl/user/type.ts';
import { ResponseData } from '@/api';
import useUserStore from '@/store/modules/user.ts';
// 搜索
const searchParams: Ref<ReqGetUserListData> = ref({ username: '', name: '' });
// 表格数据
const userList: Ref<Records> = ref([]);
const userTableRef = ref();
const loadingTable = ref(false);
// 抽屉相关
const refresh = ref(false);
const drawerVisible1 = ref(false);
const drawerTitle1 = ref('');
// 添加、更新、删除用户相关
const userForm: Ref<User> = ref({ username: '', name: '', password: '' });
const userFormRef = ref();
//表单校验
const validatorUsername = (rule: any, value: any, callBack: any) => {
  // 用户名字|昵称 至少5位
  if (value && value.trim().length >= 5) {
    callBack();
  } else {
    callBack(new Error('用户名至少5位'));
  }
};
const userFormRules = {
  username: [
    {
      required: true,
      trigger: 'blur',
      validator: validatorUsername,
    },
  ],
  name: [
    {
      required: true,
      message: '请输入用户名称',
      trigger: 'blur',
    },
    {
      min: 5,
      max: 10,
      message: '5-10位长度',
      trigger: 'blur',
    },
  ],
  password: [
    {
      required: true,
      message: '请输入用户密码',
      trigger: 'blur',
    },
    {
      pattern: /^[a-zA-Z0-9]{6,}$/,
      message: '至少6位由数字和26个英文字母',
      trigger: 'blur',
    },
  ],
};
// 分页相关
const pageCurrent = ref(1);
const pageSize = ref(10);
const pageTotal = ref(100);
// 分配角色相关
const drawerVisible2 = ref(false);
const addRoleUser = ref({ username: '', id: -1 });
const allRole = ref([]);
const checkedRole = ref([]);
const checkAllRole = ref(false);
const isIndeterminateRole = ref(false);

onMounted(() => {
  getUserList();
});

const search = () => {
  pageCurrent.value = 1;
  getUserList();
};
const resetForm = () => {
  pageCurrent.value = 1;
  searchParams.value = { username: '', name: '' };
  getUserList();
};

const showAddDrawer = () => {
  drawerVisible1.value = true;
  drawerTitle1.value = '添加用户';
  userForm.value = {};
  nextTick(() => {
    userFormRef.value.clearValidate();
  });
};

const showUpdateDrawer = async (row) => {
  const result: ReqGetUserInfoData = await reqGetUserInfo(row.id);
  if (result.code === 200) {
    drawerVisible1.value = true;
    drawerTitle1.value = '编辑用户';
    userForm.value = result.data;
    refresh.value = row.username == useUserStore().username;
    await nextTick(() => {
      userFormRef.value.clearValidate();
    });
  } else {
    ElNotification({
      type: 'error',
      message: '查询用户信息失败',
    });
  }
};
const cancelClick = () => {
  drawerVisible1.value = false;
  userForm.value = {};
};
const saveUser = async () => {
  try {
    await userFormRef.value.validate();
  } catch {
    return;
  }
  const result: ResponseData = await reqAddOrUpdateUser(userForm.value);
  console.log(result);
  console.log(result.code);
  if (result.code === 200) {
    ElNotification({
      type: 'success',
      message: userForm.value.id ? '更新成功' : '新增成功',
    });
    if (!userForm.value.id) pageCurrent.value = 1;
    // pageCurrent.value = userForm.value.id ? pageCurrent.value : 1;
    if (refresh.value === true) {
      window.location.reload();
    } else {
      await getUserList();
    }
    drawerVisible1.value = false;
  } else {
    ElNotification({
      type: 'error',
      message: userForm.value.id ? '更新失败' : '新增失败',
    });
  }
};

const deleteuser = async (row) => {
  const result: ResDeleteUserListData = await reqDeleteUser(row.id);
  if (result.code === 200) {
    ElNotification({
      type: 'success',
      message: '删除成功！',
    });
    if (userList.value.length <= 1) {
      pageCurrent.value = 1;
    }
    await getUserList();
  } else {
    ElNotification({
      type: 'error',
      message: result.data,
    });
  }
};
const deleteUserList = async () => {
  const idList = userTableRef.value.getSelectionRows().map((item) => item.id);
  const result: ResDeleteUserListData = await reqDeleteUserList(idList);
  if (result.code === 200) {
    ElNotification({
      type: 'success',
      message: '批量删除成功！',
    });
  } else {
    ElNotification({
      type: 'error',
      message: '批量删除失败！',
    });
  }
  pageCurrent.value = 1;
  await getUserList();
};
const getUserList = async () => {
  loadingTable.value = true;
  const res: ResGetUserListData = await reqGetUserList(
    pageCurrent.value,
    pageSize.value,
    searchParams.value,
  );
  loadingTable.value = false;
  if (res.code == 200) {
    pageTotal.value = res.data.total;
    userList.value = res.data.records;
  } else {
    ElNotification({
      type: 'error',
      message: '获取用户列表失败！' + res.message,
    });
  }
};

const handleSizeChange = () => {
  getUserList();
};
const handleCurrentChange = () => {
  getUserList();
};

const setRole = async (row) => {
  addRoleUser.value = JSON.parse(JSON.stringify(row));
  const result: ResGetUserRoleListData = await reqGetUserRoleList(row.id);
  if (result.code === 200) {
    allRole.value = result.data.allRolesList;
    checkedRole.value = result.data.assignRoles;
    drawerVisible2.value = true;
  } else {
    ElNotification({
      type: 'error',
      message: '获取角色信息列表失败',
    });
  }
};

const cancelClickRole = () => {
  drawerVisible2.value = false;
};
const handleCheckAllRoleChange = (val: boolean) => {
  checkedRole.value = val ? allRole.value : [];
  isIndeterminateRole.value = false;
};

const handleCheckedRoleChange = (value: any[]) => {
  const checkedCount = value.length;
  checkAllRole.value = checkedCount === allRole.value.length;
  isIndeterminateRole.value =
    checkedCount > 0 && checkedCount < allRole.value.length;
};

const saveRole = async () => {
  const roleIdList: number[] = checkedRole.value.map((item) => item.id);
  const userId: number = addRoleUser.value.id;
  const data = {
    roleIdList: roleIdList,
    userId: userId,
  };
  const result: ResponseData = await reqAssignUserRoleList(data);
  if (result.code === 200) {
    ElNotification({
      type: 'success',
      message: '分配角色成功！',
    });
    window.location.reload();
    drawerVisible2.value = false;
  } else {
    ElNotification({
      type: 'error',
      message: '分配角色失败！',
    });
  }
};
</script>

<style scoped lang="scss">
.el-card-top {
  height: 70px;
  margin-bottom: 20px;

  .el-form-top {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .el-form-input {
      width: 250px;
    }
  }
}
</style>
