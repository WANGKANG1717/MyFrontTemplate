<template>
  <div class="login_container">
    <el-row>
      <el-col :span="12" :xs="0"></el-col>
      <el-col :span="12" :xs="24">
        <div class="login_form_container">
          <el-form
            class="login_form"
            ref="loginFormRef"
            :rules="loginFormRules"
            :model="loginForm"
          >
            <h1 class="h1">Hello</h1>
            <h2>欢迎登录</h2>
            <el-form-item prop="username">
              <el-input
                :prefix-icon="User"
                v-model="loginForm.username"
              ></el-input>
            </el-form-item>
            <el-form-item prop="password">
              <el-input
                type="password"
                v-model="loginForm.password"
                :show-password="true"
                :prefix-icon="Lock"
              ></el-input>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="login" class="login_btn">
                登录
              </el-button>
            </el-form-item>
          </el-form>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { User, Lock } from '@element-plus/icons-vue';
import { reactive, ref } from 'vue';
import useUserStore from '@/store/modules/user';
import { useRouter, useRoute } from 'vue-router';
import { ElNotification } from 'element-plus';
import getTime from '@/utils/time';

let loginForm = reactive({ username: '', password: '' });
const loginFormRef = ref();
let userStore = useUserStore();
let $router = useRouter();
let $route = useRoute();

const validatorUsername = (rule: any, value: string, callback: any) => {
  // rule: 校验规则
  // value: 输入值
  // callback: 回调函数
  // /^\d{5, 10}$/.test(value)
  // console.log(rule);
  // console.log(value);
  if (!value || !value.trim()) {
    callback(new Error('请输入账号'));
  } else if (value.length < 5 || value.length > 10) {
    callback(new Error('账号长度为5-10位'));
  } else {
    callback();
  }
};

const loginFormRules = ref({
  username: [
    // {
    //   required: true,
    //   min: 4,
    //   max: 10,
    //   message: '账号长度为4-10位',
    //   trigger: 'blur',
    // },
    // 自定有校验表单
    {
      trigger: 'blur',
      validator: validatorUsername,
    },
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 16, message: '密码长度为6-16位', trigger: 'blur' },
  ],
});

const login = async () => {
  console.log(loginForm);
  try {
    await loginFormRef.value.validate();
  } catch (error) {
    ElNotification({
      type: 'error',
      message: '表单校验失败，请检查！',
    });
    return;
  }

  try {
    await userStore.userLogin(loginForm);
    let redirect: any = $route.query.redirect;
    $router.push({ path: redirect || '/' });
    ElNotification({
      type: 'success',
      message: `HI, ${getTime()}好`,
    });
  } catch (error) {
    console.log(error);
    ElNotification({
      type: 'error',
      message: error as string,
    });
  }

  // try {
  //   await userStore.userReqInfo();
  // } catch (error) {
  //   ElNotification({
  //     type: 'error',
  //     message: (error as Error).message,
  //   });
  // }
};
</script>

<style lang="scss" scoped>
.login_container {
  width: 100vw;
  height: 100vh;
  background: url('@/assets/images/background.jpg') no-repeat;
  background-size: cover;

  .login_form_container {
    width: 100%;
    height: 100vh;
    display: flex;
    justify-content: center; /* 水平居中 */
    align-items: center; /* 垂直居中 */
    .login_form {
      background: url('@/assets/images/login_form.png') no-repeat;
      background-size: cover;
      width: 60%;
      padding: 40px;

      h1 {
        color: #ffffff;
        font-size: 40px;
      }
      h2 {
        color: #ffffff;
        font-size: 20px;
        margin: 20px 0px;
      }
      .login_btn {
        width: 100%;
      }
    }
  }
}
</style>
