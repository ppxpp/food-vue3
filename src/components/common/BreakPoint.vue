<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue';

function getCurrentBreakpoint() {
    const breakpoints = {
        xs: '(max-width: 575px)',
        sm: '(min-width: 576px) and (max-width: 767px)',
        md: '(min-width: 768px) and (max-width: 991px)',
        lg: '(min-width: 992px) and (max-width: 1199px)',
        xl: '(min-width: 1200px) and (max-width: 1399px)',
        xxl: '(min-width: 1400px)'
    };

    for (let breakpoint in breakpoints) {
        if (window.matchMedia(breakpoints[breakpoint]).matches) {
            return breakpoint;
        }
    }

    return 'Unknown';
};

const currentBreakpoint = ref('');

onMounted(() => {
    updateBreakpointInfo();
    window.addEventListener('resize', updateBreakpointInfo);
});

onBeforeUnmount(() => {
    window.removeEventListener('resize', updateBreakpointInfo);
});

const updateBreakpointInfo = () => {
    currentBreakpoint.value = getCurrentBreakpoint();
};
</script>
<template>
    <div class="breakpoint-info position-fixed bottom-0 start-0 p-3">
        Bootstrap Breakpoint:
        <strong>{{ currentBreakpoint }}</strong>
    </div>
</template>
<style scoped>
.breakpoint-info {
    color: white;
    text-shadow: 0px 0px 5px #000000;
}
</style>