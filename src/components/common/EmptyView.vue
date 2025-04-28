<script setup>
const props = defineProps({
    content: { type: String, default: '暂无内容', },
});
</script>
<template>
    <div class="text-center">
        <img src="/empty_content.png" style="width: 300px; height: 300px;" alt="">
        <div>{{ props.content }}</div>
    </div>
</template>