<script setup>
/**
 * 定义组件的入参
 * @param {Array} items 每个元素是一个对象类型的数据。
 * @param {String} item.label 显示的文字
 * @param {String} item.to 跳转的路径
 * @param {Function} item.checkActive 自定义激活此导航项的判断函数。函数入参为当前url的路径，返回true表示激活当前导航项。
 */
const props = defineProps({
    items: { type: Array, required: true }
});

import { useRoute } from 'vue-router';
const route = useRoute();

function isActive(item) {
    const funcCheckActive = item.checkActive != undefined ? item.checkActive : ((routePath) => { 
        return routePath.includes(item.to); 
    });
    return funcCheckActive(route.path);
}

</script>
<template>
    <ul class="" style="width: 180px;">
        <li class="mb-3" v-for="item in items" :key="item.label">
            <router-link :class="['no-underline', 'link', isActive(item) ? 'active' : '']" :to="item.to">
                {{ item.label }}
            </router-link>
        </li>
    </ul>
</template>
<style scoped>
ul {
    list-style-type: none;
    margin: 0px;
    padding: 0px;
    text-align: center
}

.link {
    color: #00000090;
    font-weight: bold;
}

.link:hover {
    color: var(--primary-color);
}

.active {
    color: var(--primary-color-fade);
}
</style>