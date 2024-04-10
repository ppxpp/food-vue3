<script setup>
const props = defineProps({
    spec: { type: Object, required: false, },
});
const emit = defineEmits(['onConfirm', 'onCancel']);

import { ref } from 'vue';
const specInfo = ref({});
const errorMsg = ref({});

if (props.spec != undefined && props.spec != null) {
    specInfo.value.id = props.spec.id;
    specInfo.value.name = props.spec.name;
    specInfo.value.sort = props.spec.sort;
}

function isNameError() {
    const error = errorMsg.value.name;
    return error != undefined && error != null && error != '';
}

function handleNameChanged() {
    errorMsg.value.name = null;
}

function isSortError() {
    const error = errorMsg.value.sort;
    return error != undefined && error != null && error != '';
}

function handleSortChanged() {
    errorMsg.value.sort = null;
}

function validateInput() {
    const specName = specInfo.value.name;
    if (specName == undefined || specName == null || specName == '') {
        errorMsg.value.name = '分类名称不能为空';
        return false;
    }
    const specOrder = specInfo.value.sort;
    if (specOrder == undefined || specOrder == null || specOrder == '') {
        errorMsg.value.sort = '分类排序不能为空';
        return false;
    }
    if (!Number.isInteger(Number(specOrder)) || Number(specOrder) <= 0) {
        errorMsg.value.sort = '分类排序只能是整数';
        return false;
    }
    return true;
}

function handleConfirm() {
    const isValid = validateInput();
    if (!isValid) {
        console.log('validate input error');
        return;
    }
    emit('onConfirm', specInfo.value);
}

</script>
<template>
    <div class="modal-container">
        <div class="bg-white shadow rounded ms-4 me-4" style="min-width: 400px;">
            <div class="header fs-4 p-3 fw-bold ">
                {{ props.spec != null ? '编辑商品分类' : '添加商品分类' }}
            </div>
            <div class="border border-bottom-0"></div>
            <div class="content fs-6 p-3" style="min-height: 80px;">
                <div class="form-group row mt-0">
                    <label class="col-3 col-form-label text-end" for="name">分类名称</label>
                    <div class="col-9">
                        <input v-model="specInfo.name" @input="handleNameChanged"
                            :class="['form-control', isNameError() ? 'is-invalid' : '']" id="name" type="text">
                        <span class="invalid-feedback">{{ errorMsg.name }}</span>
                    </div>
                </div>
                <div class="form-group row mt-3">
                    <label class="col-3 col-form-label text-end" for="sort">分类排序</label>
                    <div class="col-9">
                        <input v-model="specInfo.sort" @input="handleSortChanged"
                            :class="['form-control', isSortError() ? 'is-invalid' : '']" id="sort" type="text">
                        <span class="invalid-feedback">{{ errorMsg.sort }}</span>
                    </div>
                </div>
            </div>
            <div class="border border-bottom-0"></div>
            <div class="d-flex justify-content-end p-2">
                <button class="primary-button pt-1 pb-1 ps-3 pe-3 me-2" @click="handleConfirm">确定</button>
                <button class="negetive-button pt-1 pb-1 ps-3 pe-3" @click="emit('onCancel')">取消</button>
            </div>
        </div>
    </div>
</template>