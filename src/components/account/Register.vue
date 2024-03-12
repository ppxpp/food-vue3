<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import api from '@/api/api.js';
import { useUserStore } from '@/store/userStore.js';

 // 1顾客，2商户
const ROLE_CUSTOMER = 1;
const ROLE_SELLER = 2;
// 用户头像链接
const avatarUrl = "https://k.sinaimg.cn/n/sinakd20117/192/w1696h1696/20240131/18a2-217bb41ed7b46a871887fc356763cfd9.jpg/w700d1q75cms.jpg";

const registerInfo = ref({
    'agreement': false,
    'role': ROLE_CUSTOMER,
    'avatarUrl': avatarUrl,
});
const errorMsg = ref({});
const router = useRouter();
const userStore = useUserStore();

function isUsernameError() {
    return errorMsg.value.username != undefined && errorMsg.value.username != null && errorMsg.value.username != '';
};

function isStoreNameError() {
    const storeName = errorMsg.value.storeName;
    return storeName != undefined && storeName != null && storeName != '';
}

function isPasswordError() {
    const password = errorMsg.value.password;
    if (password == undefined || password == null || password == '') {
        return false;
    }
    return password.length >= 6;
}

function isPasswordConfirmError() {
    const passwordConfirm = errorMsg.value.passwordConfirm;
    if (passwordConfirm == undefined || password == null || password == '') {
        return false;
    }
    return true;
}

function isAgreementError() {
    const error = errorMsg.value.agreement;
    return error != undefined && error != null && error != '';
}

function isRegisterError() {
    const error = errorMsg.value.register;
    return error != undefined && error != null && error != '';
}

function handleUserNameChanged() {
    errorMsg.value.username = null;
    errorMsg.value.register = null;
}

function handleStoreNameChanged() {
    errorMsg.value.storeName = null;
    errorMsg.value.register = null;
}

function handlePasswordChanged() {
    errorMsg.value.password = null;
    errorMsg.value.passwordConfirm = null;
    errorMsg.value.register = null;
}

function handlePasswordConfirmChanged() {
    errorMsg.value.passwordConfirm = null;
    errorMsg.value.register = null;
}

function handleAgreementChanged() {
    errorMsg.value.agreement = null;
    errorMsg.value.register = null;
}

/**
 * 验证用户的输入
 */
function validateInput() {
    const role = registerInfo.value.role;
    const username = registerInfo.value.username;
    if (username == undefined || username == null || username == '') {
        errorMsg.value.username = "请输入用户名";
        return false;
    }
    const storeName = registerInfo.value.storeName;
    if (role == ROLE_SELLER && (storeName == undefined || storeName == null || storeName == '')) {
        errorMsg.value.storeName = "请输入店铺名称";
        return false;
    }
    const password = registerInfo.value.password;
    if (password == undefined || password == null || password == '') {
        errorMsg.value.password = "请输入密码";
        return false;
    }
    if (password.length < 6) {
        errorMsg.value.password = "密码格式不正确";
        return false;
    }
    const passwordConfirm = registerInfo.value.passwordConfirm;
    if (passwordConfirm == undefined || passwordConfirm == null || passwordConfirm == '') {
        errorMsg.value.passwordConfirm = "请确认密码";
        return false;
    }
    if (password != passwordConfirm) {
        errorMsg.value.passwordConfirm = "两次输入的密码不一致";
        return false;
    }
    const agreement = registerInfo.value.agreement;
    if (agreement != true) {
        errorMsg.value.agreement = "请先阅读并同意用户协议";
        return false;
    }
    return true;
}

async function registerAccount() {
    const isInputValid = validateInput();
    if (!isInputValid) {
        return;
    }
    errorMsg.value.register = null;
    const registerRsp = await api.register(
        registerInfo.value.username, 
        registerInfo.value.password, 
        registerInfo.value.avatarUrl, 
        registerInfo.value.role, 
        registerInfo.value.storeName
    );
    if (registerRsp.code != 200) {
        // console.log('register failed. registerRsp = ', registerRsp);
        if (registerRsp.msg != undefined && registerRsp.msg != null && registerRsp.msg != '') {
            errorMsg.value.register = registerRsp.msg;
        } else {
            errorMsg.value.register = '注册失败';
        }
        return;
    }
    // 执行登录操作
    const loginRsp = await api.login(
        registerInfo.value.username, 
        registerInfo.value.password,
        registerInfo.value.role
    );
    // console.log('loginRsp = ', loginRsp);
    if (loginRsp.code != 200) {
        errorMsg.value.register = '注册失败';
        return;
    }
    const token = loginRsp.data.token;
    // 执行拉取用户信息操作
    const userInfoRsp = await api.getUserInfo(token);
    // console.log('userInfoRsp = ', userInfoRsp);
    if (userInfoRsp.code != 200) {
        errorMsg.value.register = userInfoRsp.msg;
        return;
    }
    userStore.login(token, registerInfo.value.role, userInfoRsp.data.name, userInfoRsp.data.imagePath);
    // 跳转回首页
    router.replace(registerInfo.value.role == ROLE_CUSTOMER ? '/' : '/seller');
}

</script>
<template>
    <div class="root-1-container page-bg">
        <div class="container">
            <div class="row justify-content-end" style="margin-top: 50px;">
                <div class="col-lg-6 col-xl-5 col-md-8 col-sm-12 p-4 rounded-1 register-panel">
                    <form>
                        <!-- 用户角色 -->
                        <div class="form-group row">
                            <label class="col-3 col-form-label text-end">账号类型</label>
                            <div class="col-9 d-flex align-items-center ">
                                <input type="radio" :value="ROLE_CUSTOMER" v-model="registerInfo.role" id="customer" name="userRole" class="custom-control-input">
                                <label class="custom-control-label ms-1" for="customer">顾客</label>
                                <input type="radio" :value="ROLE_SELLER" v-model="registerInfo.role" id="seller" name="userRole" class="custom-control-input ms-3">
                                <label class="custom-control-label ms-1" for="seller">商家</label>
                            </div>
                        </div>
                        <!-- 用户头像 -->
                        <div class="form-group row mt-3">
                            <label class="col-3 col-form-label text-end" for="username">头像</label>
                            <div class="col-9">
                                <img class="avatar-img" :src="registerInfo.avatarUrl" />
                            </div>
                        </div>
                        <!-- 用户名 -->
                        <div class="form-group row mt-3">
                            <label class="col-3 col-form-label text-end" for="username">用户名</label>
                            <div class="col-9">
                                <input @input="handleUserNameChanged" :class="['form-control', isUsernameError() ? 'is-invalid' : '']" id="username"
                                    type="text" v-model="registerInfo.username">
                                <span class="invalid-feedback" v-show="isUsernameError()">{{ errorMsg.username }}</span>
                            </div>
                        </div>
                        <!-- 店铺名 -->
                        <div class="form-group row mt-3" v-if="registerInfo.role == ROLE_SELLER">
                            <label class="col-3 col-form-label text-end" for="storeName">店铺名</label>
                            <div class="col-9">
                                <input @input="handleStoreNameChanged" :class="['form-control', isStoreNameError() ? 'is-invalid' : '']" id="storeName"
                                    type="text" v-model="registerInfo.storeName">
                                <span class="invalid-feedback" v-show="isStoreNameError()">{{ errorMsg.storeName }}</span>
                            </div>
                        </div>
                        <!-- 密码输入 -->
                        <div class="form-group row mt-3">
                            <label class="col-3 col-form-label text-end" for="password">密码</label>
                            <div class="col-9">
                                <input @input="handlePasswordChanged" :class="['form-control', isPasswordError() ? 'is-invalid' : '']" id="password"
                                    type="password" v-model="registerInfo.password">
                                <span class="invalid-feedback" v-show="isPasswordError()">{{ errorMsg.password }}</span>
                                <span class="form-text">密码最少包含6位字符</span>
                            </div>
                        </div>
                        <!-- 密码确认 -->
                        <div class="form-group row mt-3">
                            <label class="col-3 col-form-label text-end" for="passwordConfirm">确认密码</label>
                            <div class="col-9">
                                <input @input="handlePasswordConfirmChanged" :class="['form-control', isPasswordConfirmError() ? 'is-invalid' : '']" id="passwordConfirm"
                                    type="password" v-model="registerInfo.passwordConfirm">
                                <span class="invalid-feedback" v-show="isPasswordConfirmError()">{{ errorMsg.passwordConfirm }}</span>
                            </div>
                        </div>
                        <!-- 用户协议 -->
                        <div class="form-group row mt-3 justify-content-end">
                            <div class="col-9">
                                <input @input="handleAgreementChanged" type="checkbox" v-model="registerInfo.agreement" :class="['custom-control-input', isAgreementError() ? 'is-invalid' : '']" id="agreement">
                                <label class="custom-control-label ms-2" for="agreement">
                                    同意
                                    <a class="primary-link no-underline" href="https://in.m.jd.com/help/app/register_info.html" target="_blank">
                                        《用户隐私协议》
                                    </a>
                                </label>
                                <span class="invalid-feedback" v-show="true">{{ errorMsg.agreement }}</span>
                            </div>
                        </div>
                        <button @click.prevent="registerAccount" class="w-100 mt-4 p-2 primary-button">
                            注册
                        </button>
                    </form>
                    <div class="mt-4 text-center ">
                        已有账号？<router-link class="primary-link no-underline" to="/login">去登录</router-link>
                    </div>
                    <div class="text-danger text-center mt-3" v-if="isRegisterError()">{{ errorMsg.register }}</div>
                </div>
            </div>
        </div>
    </div>
</template>
<style scoped>
.page-bg {
    background: url(https://pic.616pic.com/bg_w1180/00/13/29/1gMWcjRFKQ.jpg) no-repeat;
    background-size: cover;
}

.register-panel {
    background-color: white;
}

.avatar-img {
    width: 100px;
    height: 100px;
}
</style>