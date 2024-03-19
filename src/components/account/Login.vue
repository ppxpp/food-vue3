<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { useRouter } from 'vue-router';
import api from '@/api/api.js';
import { useUserStore } from '@/store/userStore.js';

// 1顾客，2商户
const ROLE_CUSTOMER = 1;
const ROLE_SELLER = 2;

const router = useRouter();
const userStore = useUserStore();
// 存储登录时用户输入的信息
const loginInfo = ref({
    role: ROLE_CUSTOMER,
});
// 存储各类错误信息
const errorMsg = ref({});
// 登录面板的tab
const customerTab = ref(null);
const sellerTab = ref(null);

// 用户选择“顾客登录”时的响应函数
const sellerRoleSelected = () => {
    loginInfo.value = {};
    loginInfo.value.role = ROLE_SELLER;
    errorMsg.value = {};
}
// 用户选择“商户登录”时的响应函数
const customerRoleSelected = () => {
    loginInfo.value = {};
    loginInfo.value.role = ROLE_CUSTOMER;
    errorMsg.value = {};
}
// 组件挂在后，注册面板tab的切换事件的监听
onMounted(() => {
    customerTab.value.addEventListener('shown.bs.tab', customerRoleSelected)
    sellerTab.value.addEventListener('shown.bs.tab', sellerRoleSelected);
})
// 组件销毁前，清除面板tab的切换事件的监听
onBeforeUnmount(() => {
    customerTab.value.removeEventListener('shown.bs.tab', customerRoleSelected);
    sellerTab.value.removeEventListener('shown.bs.tab', sellerRoleSelected);
})

// 判断输入的用户名是否有错误
function isUsernameError() {
    const error = errorMsg.value.username;
    return error != undefined && error != null && error != '';
}
// 判断输入的密码是否有错误
function isPasswordError() {
    const error = errorMsg.value.password;
    return error != undefined && error != null && error != '';
}
// 判断登录操作是否有错误
function isLoginError() {
    const error = errorMsg.value.login;
    return error != undefined && error != null && error != '';
}
// 当输入的用户名发生变化时的处理函数
function handleUserNameChanged() {
    errorMsg.value.username = null;
    errorMsg.value.login = null;
}
// 当输入的密码发生变化时的处理函数
function handlePasswordChanged() {
    errorMsg.value.password = null;
    errorMsg.value.login = null;
}
// 验证用户输入信息的正确性
function validateInput() {
    const username = loginInfo.value.username;
    if (username == undefined || username == null || username == '') {
        errorMsg.value.username = "请输入用户名";
        return false;
    }
    const password = loginInfo.value.password;
    if (password == undefined || password == null || password == '') {
        errorMsg.value.password = "请输入密码";
        return false;
    }
    if (password.length < 6) {
        errorMsg.value.password = "密码格式不正确";
        return false;
    }
    return true;
}
// 执行登录操作
async function login() {
    // 1. 验证输入数据
    const isInputValid = validateInput();
    if (!isInputValid) {
        return;
    }
    errorMsg.value.login = null;
    // 2. 调用登录接口获取token
    const loginRsp = await api.login(
        loginInfo.value.username, 
        loginInfo.value.password, 
        loginInfo.value.role
    );
    // console.log('loginRsp = ', loginRsp);
    if (loginRsp.code != 200) {
        // 2.1 如登录失败，显示提示信息
        if (loginRsp.msg != undefined && loginRsp.msg != null && loginRsp.msg != '') {
            errorMsg.value.login = loginRsp.msg;
        } else {
            errorMsg.value.login = '登录失败';
        }
        return;
    }
    const token = loginRsp.data.token;
    // 3. 执行拉取用户信息操作
    const userInfoRsp = await api.getUserInfo(token);
    // console.log('userInfoRsp = ', userInfoRsp);
    if (userInfoRsp.code != 200) {
        errorMsg.value.login = userInfoRsp.msg;
        return;
    }
    // 4. 保存用户信息到store
    userStore.login(token, loginInfo.value.role, userInfoRsp.data.name, userInfoRsp.data.imagePath);
    // 5. 跳转回首页
    router.replace(loginInfo.value.role == ROLE_CUSTOMER ? '/' : '/seller');
}
</script>
<template>
    <div class="root-1-container page-bg">
        <div class="container">
            <div class="row justify-content-end" style="margin-top: 50px;">
                <div class="col-lg-6 col-xl-5 col-md-8 col-sm-12 p-4 rounded-1 login-panel">
                    <!-- 面板顶部不同用户类型的切换tab -->
                    <ul class="nav nav-tabs nav-justified">
                        <li class="nav-item">
                            <button ref="customerTab"
                                :class="['nav-link', loginInfo.role == ROLE_CUSTOMER ? 'active' : '']"
                                data-bs-toggle="tab" type="button">顾客登录</button>
                        </li>
                        <li class="nav-item">
                            <button ref="sellerTab" :class="['nav-link', loginInfo.role == ROLE_SELLER ? 'active' : '']"
                                data-bs-toggle="tab" type="button">商户登录</button>
                        </li>
                    </ul>
                    <div class="border-start border-end border-bottom p-3">
                        <form>
                            <!-- 用户名 -->
                            <div class="form-group row">
                                <label class="form-label" for="username">用户名</label>
                                <div>
                                    <input @input="handleUserNameChanged"
                                        :class="['form-control', isUsernameError() ? 'is-invalid' : '']" id="username"
                                        type="text" v-model="loginInfo.username">
                                    <span class="invalid-feedback">{{ errorMsg.username }}</span>
                                </div>
                            </div>
                            <!-- 密码输入 -->
                            <div class="form-group row mt-3">
                                <label class="form-label" for="password">密码</label>
                                <div>
                                    <input @input="handlePasswordChanged"
                                        :class="['form-control', isPasswordError() ? 'is-invalid' : '']" id="password"
                                        type="password" v-model="loginInfo.password">
                                    <span class="invalid-feedback">{{ errorMsg.password }}</span>
                                </div>
                            </div>
                        </form>
                        <!-- 登录按钮 -->
                        <button @click.prevent="login" class="w-100 mt-4 p-2 primary-button">
                            登录
                        </button>
                        <!-- 注册链接 -->
                        <div class="mt-4 text-center ">
                            还没有账号？<router-link class="primary-link no-underline" to="/register">去注册</router-link>
                        </div>
                        <!-- 登录异常信息提示 -->
                        <div class="text-danger text-center mt-3" v-if="isLoginError()">{{ errorMsg.login }}</div>
                    </div>

                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.page-bg {
    background: url(https://pic.616pic.com/bg_w1180/00/13/29/1gMWcjRFKQ.jpg) no-repeat #F4F4F4;
    background-size: cover;
}

.login-panel {
    background-color: white;
    border-radius: 3px;
    padding: 5px;
}
/* 设置登录面板切换用户角色tab的样式 */
.nav-link.active {
  color: var(--primary-color-fade);
  font-weight: bold;
}
.nav-link {
    color: #000000d0;
}
</style>