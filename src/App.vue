<script setup>
import Header from '@/components/common/Header.vue';
import Breakpoint from '@/components/common/BreakPoint.vue';

</script>

<template>
  <div class="parent-container" style="background-color: #ffffffd0;">
    <Breakpoint></Breakpoint>
    <Header></Header>
    <router-view></router-view>
  </div>
</template>

<style scoped>

.parent-container {
    display: flex;
    flex-direction: column;
    min-height: 100vh; /* 设置最小高度为视窗高度 */
  }



</style>
