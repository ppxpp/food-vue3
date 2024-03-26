<script setup>
import { computed, ref } from 'vue';
import { v4 as uuidv4 } from 'uuid';
import IcEdit from '@/assets/svg/edit_black.svg';
import Cropper from '@/components/common/Cropper.vue';
import api from '@/api/api.js';
import { useUserStore } from '@/store/userStore';

const userStore = useUserStore();

// 是否正在修改用户头像
const isUpdatingAvatar = ref(false);
// 是否展示用户名编辑框
const isEditingUsername = ref(false);
// 是否正在更新用户名
const isUpdatingUsername = ref(false);
const username = ref(userStore.username);

// 存储头像裁剪动作的状态
const cropState = ref({
    imageFile: null, // 待裁剪的图片文件
    showCrop: false,  // 是否显示裁剪框
    onCancel: null,   // 处理用户取消裁剪的回调函数
    onConfirm: null,  // 处理用户确认裁剪的回调函数
    // croppedData: null,// 裁剪后的图片数据，为blob类型
});

// 引用页面中选择头像图片文件的file控件
const chooseImageInput = ref(null);

function chooseImageFile() {
    chooseImageInput.value.click();
}

function onImageFileSelected(e) {
    const file = e.target.files[0]; // 获取用户选择的文件
    cropState.value.imageFile = file;
    cropState.value.showCropper = true;
    cropState.value.onCancel = () => {
        cropState.value.imageFile = null;
        cropState.value.showCropper = false;
        chooseImageInput.value.value = null;
    }
    cropState.value.onConfirm = (data) => {
        cropState.value.imageFile = null;
        cropState.value.showCropper = false;
        chooseImageInput.value.value = null;
        changeAvatar(data)
    }
}

async function changeAvatar(croppedData) {
    isUpdatingAvatar.value = true;
    // 上传裁剪后的头像数据
    // 使用uuid来生成唯一的文件名
    const croppedFile = new File([croppedData], 'avatar_' + uuidv4() + '.jpg');
    const imageUrl = await api.uploadFile(croppedFile);
    if (imageUrl == null) {
        isUpdatingAvatar.value = false;
        return;
    }
    const rsp = await api.editUserInfo(null, imageUrl);
    if (rsp.code != 200) {
        isUpdatingAvatar.value = false;
        return;
    }
    userStore.updateAvatarUrl(imageUrl);
    isUpdatingAvatar.value = false;
}

async function changeUsername() {
    const name = username.value;
    if (name == undefined || name == null || name == '') {
        return;
    }
    isUpdatingUsername.value = true;
    const rsp = await api.editUserInfo(name, null);
    if (rsp.code != 200) {
        isUpdatingUsername.value = false;
        return;
    }
    userStore.updateUsername(name, null);
    isUpdatingUsername.value = false;
    isEditingUsername.value = false;
}
</script>
<template>
    <div>
        <!-- 头像编辑 -->
        <div class="d-flex align-items-center ">
            <div style="width: 60px;" class="text-end fw-bold ">头像</div>
            <div style="width: 100px; height: 100px;" class="ms-4 d-inline-block">
                <img class="avatar w-100 h-100" :src="userStore.avatarUrl" alt="用户头像">
                <div v-if="isUpdatingAvatar" style="top:-100%"
                    class="position-relative start-0 d-flex align-items-center justify-content-center w-100 h-100">
                    <div class="spinner-border avatar-loading"></div>
                </div>
            </div>
            <img v-if="!isUpdatingAvatar" :src="IcEdit" class="icon_edit ms-4" @click="chooseImageFile">
            <input ref="chooseImageInput" class="invisible" type="file" accept="image/*"
                @change="onImageFileSelected" />
        </div>
        <!-- 用户名编辑 -->
        <div class="mt-5 d-flex align-items-center ">
            <div style="width: 60px;" class="text-end fw-bold">用户名</div>
            <div v-if="!isEditingUsername" class="ms-4 d-flex align-items-center ">
                <div class="fs-4">{{ userStore.username }}</div>
                <img v-if="!isUpdatingAvatar" :src="IcEdit" class="icon_edit ms-4" @click="isEditingUsername = true">
            </div>
            <div v-else class="ms-4 d-flex align-items-center">
                <input type="text" class="form-control" v-model="username" :disabled="isUpdatingUsername" />
                <button @click="changeUsername" class="primary-button ms-3 pt-1 pb-1 text-nowrap"
                    style="font-size: 14px; width:70px">
                    <span v-show="isUpdatingUsername" class="spinner-border spinner-border-sm" role="status"
                        aria-hidden="true"></span>
                    {{ isUpdatingUsername ? '' : '确认' }}
                </button>
                <button class="negetive-button ms-2 ps-2 pe-2 pt-1 pb-1 text-nowrap" style="font-size: 14px;"
                    @click="isEditingUsername = false" :disabled="isUpdatingUsername">取消</button>
            </div>
        </div>
        <!-- 头像裁剪 -->
        <Cropper :fileArgs="cropState.imageFile" v-if="cropState.showCropper" @onCancel="cropState.onCancel"
            @onConfirm="cropState.onConfirm"></Cropper>
    </div>
</template>
<style scoped>
.icon_edit {
    cursor: pointer;
    width: 20px;
    height: 20px;
}
</style>