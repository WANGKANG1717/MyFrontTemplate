<template>
  <div>
    <el-card class="el-card-top">
      <el-form inline class="el-form-top">
        <el-form-item label="角色名称">
          <el-input
            placeholder="请输入角色名"
            v-model="searchParams.roleName"
            class="el-form-input"
          >
            角色名称
          </el-input>
        </el-form-item>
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
        icon="Plus"
        @click="addRole"
        v-has="'btn.Role.add'"
      >
        添加
      </el-button>
      <el-button
        type="danger"
        icon="Delete"
        @click="deleteRoleList"
        v-has="'btn.Role.remove'"
      >
        批量删除
      </el-button>
      <el-table
        border
        style="margin: 10px 0"
        :data="roleList"
        ref="roleTableRef"
        v-loading="lodingTable"
      >
        <el-table-column type="selection"></el-table-column>
        <el-table-column type="index" label="#" width="50"></el-table-column>
        <el-table-column
          show-overflow-tooltip
          label="ID"
          align="center"
          prop="id"
        ></el-table-column>
        <el-table-column
          show-overflow-tooltip
          label="职位名称"
          align="center"
          prop="roleName"
        ></el-table-column>
        <el-table-column
          show-overflow-tooltip
          label="备注"
          align="center"
          prop="remark"
        ></el-table-column>
        <el-table-column
          show-overflow-tooltip
          label="创建时间"
          align="center"
          prop="createTime"
        ></el-table-column>
        <el-table-column
          show-overflow-tooltip
          label="更新时间"
          align="center"
          prop="updateTime"
        ></el-table-column>
        <el-table-column width="270px">
          <template #default="{ row }">
            <el-button
              type="primary"
              size="small"
              icon="User"
              @click="setPermission(row)"
              v-has="'btn.Role.assgin'"
            >
              分配权限
            </el-button>
            <el-button
              type="primary"
              size="small"
              icon="Edit"
              @click="editRole(row)"
              v-has="'btn.Role.update'"
            >
              编辑
            </el-button>
            <el-popconfirm
              :title="`你确定删除 ${row.roleName} 吗？`"
              @confirm="deleteRole(row)"
            >
              <template #reference>
                <el-button
                  type="danger"
                  size="small"
                  icon="Delete"
                  v-has="'btn.Role.remove'"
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
      <el-drawer :title="drawerTitle1" v-model="drawerVisible1">
        <template #default>
          <div>
            <el-form
              label-width="80px"
              :model="roleForm"
              :rules="roleFormRules"
              ref="roleFormRef"
            >
              <el-form-item label="ID" v-if="roleForm.id">
                <el-input v-model="roleForm.id" :disabled="true"></el-input>
              </el-form-item>
              <el-form-item label="角色名" prop="roleName">
                <el-input v-model="roleForm.roleName"></el-input>
              </el-form-item>
              <el-form-item label="备注" prop="remark">
                <el-input v-model="roleForm.remark"></el-input>
              </el-form-item>
            </el-form>
          </div>
        </template>
        <template #footer>
          <div style="flex: auto">
            <el-button @click="cancelClickRole">取消</el-button>
            <el-button type="primary" @click="saveRole">保存</el-button>
          </div>
        </template>
      </el-drawer>
      <el-drawer title="分配权限" v-model="drawerVisible2">
        <template #default>
          <el-tree
            ref="permissionTreeRef"
            :data="permissionData"
            :props="permissionDefaultProps"
            show-checkbox
            node-key="id"
            default-expand-all
            :default-checked-keys="permissionCheckedKeys"
          />
        </template>
        <template #footer>
          <div style="flex: auto">
            <el-button @click="cancelPermission">取消</el-button>
            <el-button type="primary" @click="confirmPermission">
              确定
            </el-button>
          </div>
        </template>
      </el-drawer>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, Ref, nextTick } from 'vue';
import {
  reqAddOrUpdateRole,
  reqDeleteRole,
  reqDeleteRoleList,
  reqGetRoleInfo,
  reqGetRoleList,
} from '@/api/acl/role';
import { ElNotification } from 'element-plus';
import {
  ReqAddOrUpdateRoleData,
  ResAddOrUpdateRoleData,
  Role,
} from '@/api/acl/role/type.ts';
import { ResponseData, ResponseData2 } from '@/api';
import {
  reqAssignPermissionList,
  reqGetRolePermission,
} from '@/api/acl/permission';
import {
  Permission,
  ReqAssignPermissionListData,
  ResGetAllPermissionData,
} from '@/api/acl/permission/type.ts';

onMounted(() => {
  getRoleList();
});
// 搜索相关
const searchParams = ref({ roleName: '' });
// 表格相关
const roleList: Ref<Role[]> = ref([]);
const lodingTable = ref(false);
const roleTableRef = ref();
// 分页相关
const pageCurrent = ref(1);
const pageSize = ref(10);
const pageTotal = ref(0);
const drawerTitle1 = ref('');
const drawerVisible1 = ref(false);
const drawerVisible2 = ref(false);
// 添加和编辑角色相关
const roleForm: Ref<ReqAddOrUpdateRoleData> = ref({});
const roleFormRules = {
  roleName: [
    {
      required: true,
      message: '请输入用户名称',
      trigger: 'blur',
    },
  ],
  remark: [
    {
      required: true,
      trigger: 'blur',
      message: '请填写评论',
    },
  ],
};
const roleFormRef = ref();
// 权限树相关
const permissionTreeRef = ref();
const permissionData = ref([]);
const permissionDefaultProps = ref({ children: 'children', label: 'name' });
const permissionCheckedKeys = ref([]);
const roleIdToSetPermission = ref(-1);

const search = () => {
  getRoleList();
};
const resetForm = () => {
  searchParams.value.roleName = '';
  getRoleList();
};
const addRole = () => {
  roleForm.value = { remark: '', roleName: '' };
  drawerTitle1.value = '添加角色';
  drawerVisible1.value = true;
  nextTick(() => {
    roleFormRef.value.clearValidate();
  });
};
const cancelClickRole = () => {
  drawerVisible1.value = false;
};
const saveRole = async () => {
  try {
    await roleFormRef.value.validate();
  } catch {
    return;
  }
  const result: ResAddOrUpdateRoleData = await reqAddOrUpdateRole(
    roleForm.value,
  );
  if (result.code === 200) {
    ElNotification({
      type: 'success',
      message: roleForm.value.id ? '编辑成功！' : '新增成功！',
    });
    drawerVisible1.value = false;
    if (!roleForm.value.id) pageCurrent.value = 1;
    await getRoleList();
  } else {
    ElNotification({
      type: 'error',
      message: (roleForm.value.id ? '编辑失败！' : '新增失败！') + result.data,
    });
  }
};
const deleteRoleList = async () => {
  lodingTable.value = true;
  const idList = roleTableRef.value.getSelectionRows().map((item) => item.id);
  const result: ResponseData = await reqDeleteRoleList(idList);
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
  await getRoleList();
};
const setPermission = async (row) => {
  roleIdToSetPermission.value = row.id;
  const result: ResGetAllPermissionData = await reqGetRolePermission(row.id);
  if (result.code === 200) {
    permissionData.value = result.data;
    permissionCheckedKeys.value = [];
    filterPermissionCheckedKeys(result.data, permissionCheckedKeys.value);
    drawerVisible2.value = true;
  } else {
    ElNotification({
      type: 'error',
      message: '获取菜单列表失败',
    });
  }
};
const filterPermissionCheckedKeys = (
  allPermission: Permission[],
  permissionCheckedKeys: number[],
) => {
  allPermission.forEach((item) => {
    if (item.select && (!item.children || item.children.length == 0)) {
      permissionCheckedKeys.push(item.id);
    }
    if (item.children && item.children.length > 0) {
      filterPermissionCheckedKeys(item.children, permissionCheckedKeys);
    }
  });
};
const editRole = async (row) => {
  const result = await reqGetRoleInfo(row.id);
  if (result.code === 200) {
    roleForm.value = result.data;
    drawerTitle1.value = '编辑角色';
    drawerVisible1.value = true;
    await nextTick(() => {
      roleFormRef.value.clearValidate();
    });
  } else {
    ElNotification({
      type: 'error',
      message: '获取角色信息失败！',
    });
  }
};
const deleteRole = async (row) => {
  const result: ResponseData = await reqDeleteRole(row.id);
  if (result.code === 200) {
    ElNotification({
      type: 'success',
      message: '删除成功',
    });
    if (roleList.value.length <= 1) {
      // 如果删除的当前页只有一条数据，则在删除完成后需要跳转到首页
      pageCurrent.value = 1;
    }
    await getRoleList();
  } else {
    ElNotification({
      type: 'error',
      message: '删除失败！',
    });
  }
};
// 注意默认此函数获取第一页的数据
const getRoleList = async () => {
  lodingTable.value = true;
  const result = await reqGetRoleList(
    pageCurrent.value,
    pageSize.value,
    searchParams.value,
  );
  lodingTable.value = false;
  if (result.code === 200) {
    pageTotal.value = result.data.total;
    roleList.value = result.data.records;
  } else {
    ElNotification({
      type: 'error',
      message: '获取角色列表失败！' + result.message,
    });
  }
};
const handleSizeChange = () => {
  getRoleList();
};
const handleCurrentChange = () => {
  getRoleList();
};
const cancelPermission = () => {
  drawerVisible2.value = false;
};
const confirmPermission = async () => {
  const arr = permissionTreeRef.value.getCheckedKeys();
  const arr1 = permissionTreeRef.value.getHalfCheckedKeys();
  let permissionIdList = arr.concat(arr1);
  const data: ReqAssignPermissionListData = {
    permissionIdList: permissionIdList,
    roleId: roleIdToSetPermission.value,
  };
  const result: ResponseData2 = await reqAssignPermissionList(data);
  if (result.code === 200) {
    drawerVisible2.value = false;
    ElNotification({ type: 'success', message: '分配权限成功' });
    window.location.reload(); // 刷新界面
  } else {
    ElNotification({ type: 'error', message: '分配权限失败' });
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
