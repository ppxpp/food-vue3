<script setup>
// 定义Cropper组件对外的属性
const props = defineProps({
    // 待裁剪的图片文件
    fileArgs: { type: File, required: true },
    // 裁剪后的宽度，单位为像素
    cropWidth: { type: Number, default: 200 },
    // 裁剪后的高度，单位为像素
    cropHeight: { type: Number, default: 200 },
});

// 定义Cropper组件对外的函数
const emit = defineEmits([
    'onCancel',  // onCancel事件无参数，表示用户取消了此次裁剪操作
    'onConfirm', // onConfirm事件会接收一个Bolb类型的入参，表示裁剪之后的图片数据
]);

import { ref, onMounted } from 'vue'
import VuePictureCropper, { cropper } from 'vue-picture-cropper'
// 裁剪组件是否可见。只有当完成图片文件的数据加载后，才设置为可见
const isCropperVisible = ref(false);
// 存储从本地加载的图片文件数据
const imageData = ref('')

// 组件加载完成后，读取待裁剪的图片文件
onMounted(async () => {
    imageData.value = ''
    const file = props.fileArgs
    // 转换为base64传给裁切组件
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => {
        // 更新裁切弹窗的图片源
        imageData.value = String(reader.result)
        // 显示裁切弹窗
        isCropperVisible.value = true
    }
})

/** 发送裁切结果事件 */
async function emitCropResult() {
    // 获取生成的blob文件信息
    const blob = await cropper.getBlob()
    emit('onConfirm', blob);
}

/** 发送取消裁剪的事件 */
function emitCancelCrop() {
    emit('onCancel');
}
/** 重置默认的裁切区域*/
const resetCropper = () => {
    cropper.reset()
}
</script>
<template>
    <div class="modal-container">
        <div class="p-2" style="background-color: #f8f8f8; width:500px">
            <!-- 图片裁切区 -->
            <VuePictureCropper :boxStyle="{
                width: '100%',
                height: '100%',
                backgroundColor: '#f8f8f8',
            }" :img="imageData" v-if="isCropperVisible" :options="{
                viewMode: 1,
                dragMode: 'drap',
                aspectRatio: props.cropWidth / props.cropHeight,
                cropBoxResizable: true,
            }" :presetMode="{
                mode: 'fixedSize',
                width: props.cropWidth,
                height: props.cropHeight,
            }" />
            <!-- 底部操作区 -->
            <div class="d-flex justify-content-between mt-2 ">
                <button class="negetive-button ps-3 pe-3 pt-1 pb-1"  @click="resetCropper">重置</button>
                <div class="d-flex">
                    <button class="primary-button ps-3 pe-3 pt-1 pb-1" @click="emitCropResult">裁剪</button>
                    <button class="negetive-button ps-3 pe-3 pt-1 pb-1 ms-3" @click="emitCancelCrop">取消</button>
                </div>
            </div>
        </div>
    </div>
</template>