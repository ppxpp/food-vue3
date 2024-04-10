<script setup>
import { ref, onMounted } from 'vue';
import { v4 as uuidv4 } from 'uuid';
import api from '@/api/api';
import IcEdit from '@/assets/svg/edit_black.svg';
import LoadingView from '@/components/common/LoadingView.vue';
import Cropper from '@/components/common/Cropper.vue';

// loading, content, empty
const pageStatus = ref('loading');
// 商铺信息
const storeInfo = ref({});
// 是否正在更新商铺照片
const isUpdatingImage = ref(false);
// 选择图片文件的input元素
const chooseImageInput = ref(null);
// 是否正在编辑商铺名
const isEditingStoreName = ref(false);
// 是否正在更新商铺名
const isUpdatingStoreName = ref(false);
// 关联用户在输入框填入的商铺名
const storeName = ref();
// 是否正在修改商铺营业状态
const isUpdatingStoreStatus = ref(false);
// 存储图片裁剪动作的状态
const cropState = ref({
    imageFile: null, // 待裁剪的图片文件
    showCropper: false,  // 是否显示裁剪框
    onCancel: null,   // 处理用户取消裁剪的回调函数
    onConfirm: null,  // 处理用户确认裁剪的回调函数
});
// 组件初始化完成后，加载商铺信息
onMounted(() => {
    loadStore();
})

async function loadStore() {
    pageStatus.value = 'loading';
    const rsp = await api.getStoreInfo();
    storeInfo.value = rsp.data;
    pageStatus.value = 'content';
    storeName.value = storeInfo.value.storeName;
}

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
        changeStoreImage(data)
    }
}
// 更改商铺照片
async function changeStoreImage(croppedData) {
    isUpdatingImage.value = true;
    // 上传裁剪后的头像数据
    // 使用uuid来生成唯一的文件名
    const croppedFile = new File([croppedData], 'store_' + uuidv4() + '.jpg');
    const imageUrl = await api.uploadFile(croppedFile);
    if (imageUrl == null) {
        isUpdatingImage.value = false;
        return;
    }
    const rsp = await api.editStoreInfo(null, imageUrl);
    if (rsp.code != 200) {
        isUpdatingImage.value = false;
        return;
    }
    storeInfo.value.img = imageUrl;
    isUpdatingImage.value = false;
}

// 更改商铺名
async function changeStoreName() {
    const name = storeName.value;
    if (name == undefined || name == null || name == '') {
        return;
    }
    isUpdatingStoreName.value = true;
    const rsp = await api.editStoreInfo(name, null);
    if (rsp.code != 200) {
        isUpdatingStoreName.value = false;
        return;
    }
    const getRsp = await api.getStoreInfo();
    if (getRsp.code == 200) {
        storeInfo.value = getRsp.data;
    }
    isUpdatingStoreName.value = false;
    isEditingStoreName.value = false;
}

// 更改商铺营业状态
async function updateStoreStatus(isOnline) {
    isUpdatingStoreStatus.value = true;
    const rsp = await api.udpateStoreStatus(isOnline);
    if (rsp.code != 200) {
        isUpdatingStoreStatus.value = false;
        return;
    }
    const storeRsp = await api.getStoreInfo();
    if (storeRsp.code == 200) {
        storeInfo.value = storeRsp.data;
    }
    isUpdatingStoreStatus.value = false;
}

</script>
<template>
    <LoadingView v-if="pageStatus === 'loading'"></LoadingView>
    <div v-if="pageStatus === 'content'">
        <!-- 商铺照片编辑 -->
        <div class="d-flex align-items-center ">
            <div style="width: 100px;" class="text-end fw-bold ">商铺照片</div>
            <div style="width: 100px; height: 100px;" class="ms-4">
                <img class="w-100 h-100" :src="storeInfo.img" alt="商铺照片">
                <div v-if="isUpdatingImage" style="top:-100%"
                    class="position-relative d-flex start-0 align-items-center justify-content-center w-100 h-100">
                    <span class="spinner-border"></span>
                </div>
            </div>
            <img v-if="!isUpdatingImage" :src="IcEdit" class="ms-4" @click="chooseImageFile"
                style="cursor: pointer; width: 20px; height: 20px;">
            <input ref="chooseImageInput" class="invisible" type="file" accept="image/*"
                @change="onImageFileSelected" />
        </div>
        <!-- 商铺名编辑 -->
        <div class="mt-5 d-flex align-items-center">
            <div style="width: 100px;" class="text-end fw-bold">商铺名</div>
            <div v-if="!isEditingStoreName" class="ms-4 d-flex align-items-center ">
                <div class="fs-4">{{ storeInfo.storeName }}</div>
                <img v-if="!isUpdatingStoreName" :src="IcEdit" class="ms-4"
                    style="cursor: pointer; width: 20px; height: 20px;" @click="isEditingStoreName = true">
            </div>
            <div v-else class="ms-4 d-flex align-items-center">
                <input type="text" class="form-control" v-model="storeName" :disabled="isUpdatingStoreName" />
                <button @click="changeStoreName" class="primary-button ms-3 pt-1 pb-1 text-nowrap"
                    style="font-size: 14px; width:70px">
                    <span v-show="isUpdatingStoreName" class="spinner-border"></span>
                    {{ isUpdatingStoreName ? '' : '确认' }}
                </button>
                <button class="negetive-button ms-2 ps-2 pe-2 pt-1 pb-1 text-nowrap" style="font-size: 14px;"
                    @click="isEditingStoreName = false" :disabled="isUpdatingStoreName">取消</button>
            </div>
        </div>
        <!-- 营业状态 -->
        <div class="mt-5 d-flex align-items-center">
            <div style="width: 100px;" class="text-end fw-bold">营业状态</div>
            <div class="ms-4 d-flex align-items-center ">
                <div class="fs-4">{{ storeInfo.online == 1 ? "营业中" : "休息中" }}</div>
                <button @click="updateStoreStatus(storeInfo.online == 1 ? false : true)"
                    :disabled="isUpdatingStoreStatus" class="primary-button ms-4 ps-3 pe-3 pt-1 pb-1"
                    style="font-size: 14px;">
                    {{ storeInfo.online == 1 ? "去休息" : "开始营业" }}
                </button>
            </div>
        </div>
    </div>
    <Cropper :fileArgs="cropState.imageFile" v-if="cropState.showCropper" @onCancel="cropState.onCancel"
        @onConfirm="cropState.onConfirm"></Cropper>
</template>
<style scoped></style>