<script setup>
const props = defineProps({
    title: { type: String, required: true, },
    content: { type: String, required: true, },
});
const emit = defineEmits(['onCancel', 'onConfirm']);
</script>
<template>
    <div class="modal-container">
        <div class="bg-white shadow rounded ms-4 me-4" style="min-width: 400px;">
            <div class="header fs-4 p-3 fw-bold ">
                {{ props.title }}
            </div>
            <div class="border border-bottom-0"></div>
            <div class="content fs-6 p-3" style="min-height: 80px;">
                {{ props.content }}
            </div>
            <div class="border border-bottom-0"></div>
            <div class="d-flex justify-content-end p-2">
                <button class="primary-button pt-1 pb-1 ps-3 pe-3 me-2" @click="emit('onConfirm')">确定</button>
                <button class="negetive-button pt-1 pb-1 ps-3 pe-3" @click="emit('onCancel')">取消</button>
            </div>
        </div>
    </div>
</template>