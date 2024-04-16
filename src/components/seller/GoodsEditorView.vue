<script setup>
/**
 * 定义商品编辑组件的入参信息
 * @param {Object} goods
 * goods.id: 商品id
 * goods.imageUrl: 商品图片
 * goods.name: 商品名称
 * goods.sort: 商品排序
 * goods.price: 商品价格
 * goods.status: 商品状态
 */
const props = defineProps({
    'goods': { type: Object, required: false, default: null },
});
/**
 * 定义组件的回调函数
 * onCancel: 取消编辑
 * onConfirm: 确认编辑，附带参数为goods对象
 *  goods.id: 商品id
 *  goods.image: 商品图片
 *  goods.name: 商品名称
 *  goods.sort: 商品排序
 *  goods.price: 商品价格
 *  goods.status: 商品状态
 */
const emit = defineEmits(['onCancel', 'onConfirm']);


import { onMounted, ref } from 'vue';
import Cropper from '@/components/common/Cropper.vue';
import IcAddImage from '@/assets/svg/icon_add_image.svg'

// 商品状态
const GOODS_STATUS_ON_SALE = 1;
const GOODS_STATUS_OFF_SALE = 0;

// 商品信息
const goodsInfo = ref({
    'imageUrl': IcAddImage,
});
// 错误信息
const errorMsg = ref({});
// 选择图片的Input控件
const chooseImageInput = ref(null);
// 裁剪组件状态
const cropState = ref({
    imageFile: null,
    showCropper: false,
    onCancel: null,
    onConfirm: null,
    croppedData: null,
});

// 如果调用函数时，goods不为空，则初始化商品信息
onMounted(() => {
    if (props.goods != null) {
        goodsInfo.value = props.goods;
    }
});

// 商品图片是否有错误
function isGoodsImageError() {
    const error = errorMsg.value.goodsImage;
    return error != undefined && error != null && error != '';
}

// 商品图片改变时，重置商品图片错误信息
function handleGoodsImageChanged() {
    errorMsg.value.goodsImage = null;
}

// 商品名称是否有错误
function isGoodsNameError() {
    const error = errorMsg.value.goodsName;
    return error != undefined && error != null && error != '';
}

// 商品名称改变时，重置商品名称错误信息
function handleGoodsNameChanged() {
    errorMsg.value.goodsName = null;
}

// 商品排序是否有错误
function isGoodsSortError() {
    const error = errorMsg.value.goodsSort;
    return error != undefined && error != null && error != '';
}

// 商品排序改变时，重置商品排序错误信息
function handleGoodsSortChanged() {
    errorMsg.value.goodsSort = null;
}

// 商品价格是否有错误
function isGoodsPriceError() {
    const error = errorMsg.value.goodsPrice;
    return error != undefined && error != null && error != '';
}

// 商品价格改变时，重置商品价格错误信息
function handleGoodsPriceChanged() {
    errorMsg.value.goodsPrice = null;
}

// 商品状态是否有错误
function isGoodsStatusError() {
    const error = errorMsg.value.goodsStatus;
    return error != undefined && error != null && error != '';
}

// 商品状态改变时，重置商品状态错误信息
function handleGoodsStatusChanged() {
    errorMsg.value.goodsStatus = null;
}

// 拉起图片选择器
function chooseImageFile() {
    chooseImageInput.value.click();
}

// 选中图片文件后，拉起裁剪框
function onGoodsImageFileSelected(e) {
    const file = e.target.files[0];
    cropState.value.imageFile = file;
    cropState.value.showCropper = true;
    cropState.value.onCancel = () => {
        cropState.value.imageFile = null;
        cropState.value.showCropper = false;
        chooseImageInput.value.value = null;
    }
    cropState.value.onConfirm = (data) => {
        cropState.value.croppedData = data;
        cropState.value.imageFile = null;
        cropState.value.showCropper = false;
        chooseImageInput.value.value = null;
        goodsInfo.value.imageUrl = URL.createObjectURL(data);
        handleGoodsImageChanged();
    }
}

// 校验用户输入的商品信息
function validateInput() {
    // 商品照片
    const imageUrl = goodsInfo.value.imageUrl;
    const croppedData = cropState.value.croppedData
    if ((imageUrl == null || !imageUrl.startsWith('http')) && croppedData == null) {
        errorMsg.value.goodsImage = '请选择商品图片';
        return false;
    }
    if (croppedData != null) {
        goodsInfo.value.croppedData = croppedData;
    }
    // 名称
    const goodsName = goodsInfo.value.name;
    if (goodsName == null || goodsName == '') {
        errorMsg.value.goodsName = '请输入商品名称';
        return false;
    }
    // 排序
    const goodsSort = goodsInfo.value.sort;
    if (goodsSort == null || goodsSort == '') {
        errorMsg.value.goodsSort = '请输入商品排序';
        return false;
    }
    if (!Number.isInteger(Number(goodsSort)) || Number(goodsSort) <= 0) {
        errorMsg.value.goodsSort = '商品排序只能是整数';
        return false;
    }
    // 价格
    const goodsPrice = goodsInfo.value.price;
    if (goodsPrice == null || goodsPrice == '') {
        errorMsg.value.goodsPrice = '请输入商品价格';
        return false;
    }
    if (Number(goodsPrice) <= 0) {
        errorMsg.value.goodsPrice = '商品价格为正数';
        return false;
    }
    // 状态
    const status = goodsInfo.value.status;
    if (status != GOODS_STATUS_ON_SALE && status != GOODS_STATUS_OFF_SALE) {
        errorMsg.value.goodsStatus = '请选择商品状态';
        return false;
    }
    return true;
}

// 响应确认按钮
function handleConfirm() {
    const isValid = validateInput();
    console.log('handleConfirm, isValid = ', isValid);
    if (!isValid) {
        return;
    }
    emit('onConfirm', goodsInfo.value);
}

</script>
<template>
    <div class="modal-container">
        <div class="bg-white shadow rounded ms-4 me-4" style="min-width: 400px;">
            <div class="header fs-4 p-3 fw-bold ">
                {{ props.goods != null ? '编辑商品' : '添加商品' }}
            </div>
            <div class="border border-bottom-0"></div>
            <div class="content fs-6 p-3" style="min-height: 80px;">
                <div class="form-group">
                    <label class="form-label">商品图</label>
                    <div>
                        <img :src="goodsInfo.imageUrl" alt="商品图" width="70px" height="70px" @click="chooseImageFile">
                        <input :class="['form-control invisible p-0', isGoodsImageError() ? 'is-invalid' : '']"
                            ref="chooseImageInput" style="height: 0px;" type="file" accept="image/*"
                            @change="onGoodsImageFileSelected" />
                        <span class="invalid-feedback">{{ errorMsg.goodsImage }}</span>
                    </div>
                </div>
                <div class="form-group">
                    <label class="form-label" for="goodsName">商品名</label>
                    <input @input="handleGoodsNameChanged"
                        :class="['form-control', isGoodsNameError() ? 'is-invalid' : '']" id="goodsName" type="text"
                        v-model="goodsInfo.name">
                    <span class="invalid-feedback">{{ errorMsg.goodsName }}</span>
                </div>
                <div class="form-group mt-2">
                    <label for="goodsSort">商品排序</label>
                    <input @input="handleGoodsSortChanged" id="goodsSort"
                        :class="['form-control', isGoodsSortError() ? 'is-invalid' : '']" type="number"
                        v-model="goodsInfo.sort">
                    <span class="invalid-feedback">{{ errorMsg.goodsSort }}</span>
                </div>
                <div class="form-group mt-2">
                    <label for="goodsPrice">商品价格</label>
                    <div class="input-group">
                        <span class="input-group-text">￥</span>
                        <input @input="handleGoodsPriceChanged" id="goodsPrice"
                            :class="['form-control', isGoodsPriceError() ? 'is-invalid' : '']" type="number"
                            v-model="goodsInfo.price">
                        <span class="invalid-feedback">{{ errorMsg.goodsPrice }}</span>
                    </div>
                </div>
                <div class="form-group mt-2">
                    <label class="form-label">商品状态</label>
                    <div class="input-group">
                        <div class="form-check form-check-inline">
                            <input @input="handleGoodsStatusChanged"
                                :class="['form-check-input', isGoodsStatusError() ? 'is-invalid' : '']" type="radio"
                                name="goodsStatus" :value=GOODS_STATUS_ON_SALE id="statusOn" v-model="goodsInfo.status">
                            <label class="form-check-label ms-2" for="statusOn">已上架</label>
                        </div>
                        <div class="form-check form-check-inline">
                            <input @input="handleGoodsStatusChanged"
                                :class="['form-check-input', isGoodsStatusError() ? 'is-invalid' : '']" type="radio"
                                name="goodsStatus" :value=GOODS_STATUS_OFF_SALE id="statusOff"
                                v-model="goodsInfo.status">
                            <label class="form-check-label ms-2" for="statusOff">已下架</label>
                        </div>
                    </div>
                    <div class="text-danger small mt-1" v-if="isGoodsStatusError()">请选择商品状态</div>
                </div>
            </div>
            <div class="border border-bottom-0"></div>
            <div class="d-flex justify-content-end p-2">
                <button class="primary-button pt-1 pb-1 ps-3 pe-3 me-2" @click="handleConfirm">确定</button>
                <button class="negetive-button pt-1 pb-1 ps-3 pe-3" @click="emit('onCancel')">取消</button>
            </div>
        </div>
    </div>
    <Cropper :fileArgs="cropState.imageFile" v-if="cropState.showCropper" @onCancel="cropState.onCancel"
        @onConfirm="cropState.onConfirm"></Cropper>
</template>