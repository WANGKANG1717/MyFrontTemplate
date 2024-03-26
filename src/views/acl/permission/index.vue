<template>
  <div>
    <el-card>
      <el-table
        :data="permissionTableData"
        style="width: 100%; margin-bottom: 20px"
        row-key="id"
        border
        v-loading="loadingPermissionData"
      >
        <el-table-column prop="id" label="ID" sortable />
        <el-table-column prop="name" label="名称" sortable />
        <el-table-column prop="code" label="路由" sortable />
        <el-table-column prop="updateTime" label="修改时间" sortable />
        <el-table-column label="操作" align="center" width="270px">
          <template #default="{ row }">
            <el-button
              type="primary"
              size="small"
              @click="addPermission(row)"
              :disabled="row.level == 4 ? true : false"
              v-has="'btn.Permission.add'"
            >
              添加菜单
            </el-button>
            <el-button
              type="primary"
              size="small"
              @click="editPermission(row)"
              :disabled="row.level == 1 ? true : false"
              v-has="'btn.Permission.update'"
            >
              修改
            </el-button>
            <el-popconfirm
              :title="`你确定删除 ${row.name} 吗？`"
              @confirm="deletePermission(row)"
            >
              <template #reference>
                <el-button
                  type="danger"
                  size="small"
                  :disabled="row.level == 1 ? true : false"
                  v-has="'btn.Permission.remove'"
                >
                  删除
                </el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    <!-- 添加或修改的弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      @closed="cancelDialog"
    >
      <el-form label-width="100px">
        <el-form-item label="菜单名称:">
          <el-input
            v-model="permissionForm.name"
            placeholder="请输入菜单名称"
          ></el-input>
        </el-form-item>
        <el-form-item label="菜单权限值:">
          <el-input
            v-model="permissionForm.code"
            placeholder="请输入菜单权限值"
          ></el-input>
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="cancelDialog">取消</el-button>
        <el-button type="primary" @click="saveOrUpdate">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import {
  reqAddOrUpdatePermission,
  reqGetAllPermission,
  reqRemovePermission,
} from '@/api/acl/permission';
import {
  Permission,
  ReqAddOrUpdatePermissionData,
  ResGetAllPermissionData,
} from '@/api/acl/permission/type.ts';
import { ElNotification } from 'element-plus';
import { ResponseData2 } from '@/api';
import { get } from 'axios';

onMounted(() => {
  getPermissionList();
});
// 表格相关数据
const permissionTableData = ref([]);
const loadingPermissionData = ref(false);
// 弹窗相关数据
const dialogVisible = ref(false);
const dialogTitle = ref('');
const permissionForm = ref<ReqAddOrUpdatePermissionData>({
  pid: 0,
  level: 0,
  name: '',
  code: '',
});
const addPermission = (row: Permission) => {
  permissionForm.value = {
    pid: row.id,
    level: row.level + 1,
    name: '',
    code: '',
  };
  dialogVisible.value = true;
  dialogTitle.value = '新增菜单';
};
const editPermission = (row: Permission) => {
  permissionForm.value = JSON.parse(JSON.stringify(row));
  dialogVisible.value = true;
  dialogTitle.value = '编辑菜单';
};
const deletePermission = async (row: Permission) => {
  const result: ResponseData2 = await reqRemovePermission(row.id);
  if (result.code === 200) {
    ElNotification({ type: 'success', message: '删除菜单成功' });
  } else {
    ElNotification({ type: 'error', message: '删除菜单失败' });
  }
  await getPermissionList();
};
const getPermissionList = async () => {
  loadingPermissionData.value = true;
  const result: ResGetAllPermissionData = await reqGetAllPermission();
  if (result.code === 200) {
    permissionTableData.value = result.data;
  } else {
    ElNotification({
      type: 'error',
      message: '获取菜单列表失败',
    });
  }
  loadingPermissionData.value = false;
};
const cancelDialog = () => {
  dialogVisible.value = false;
};
const saveOrUpdate = async () => {
  const result = await reqAddOrUpdatePermission(permissionForm.value);
  if (result.code === 200) {
    ElNotification({
      type: 'success',
      message: permissionForm.value.id ? '修改成功' : '新增成功',
    });
  } else {
    ElNotification({
      type: 'error',
      message: permissionForm.value.id ? '修改失败' : '新增失败',
    });
  }
  dialogVisible.value = false;
  await getPermissionList();
};
</script>

<style scoped></style>
