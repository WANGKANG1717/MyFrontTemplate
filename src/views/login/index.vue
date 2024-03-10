<template>
  <div class="login_container">
    <el-row>
      <el-col :span="12" :xs="0"></el-col>
      <el-col :span="12" :xs="24">
        <div class="login_form_container">
          <el-form class="login_form">
            <h1 class="h1">Hello</h1>
            <h2>欢迎登录</h2>
            <el-form-item>
              <el-input
                :prefix-icon="User"
                v-model="loginForm.username"
              ></el-input>
            </el-form-item>
            <el-form-item>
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
import { reactive } from 'vue';
import useUserStore from '@/store/modules/user';
import { useRouter, useRoute } from 'vue-router';
import { ElNotification } from 'element-plus';

let loginForm = reactive({ username: '', password: '' });
let userStore = useUserStore();
let router = useRouter();
let Route = useRoute();
const login = async () => {
  console.log(loginForm);

  try {
    await userStore.userLogin(loginForm);
    // let redirect: any = Route.query.red;
    // router.push({ path: redirect || '/' });
    // ElNotification({
    //   type: 'success',
    //   message: '你好',
    // });
  } catch (error) {
    ElNotification({
      type: 'error',
      message: (error as Error).message,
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
