<script setup>
import { ref } from 'vue';
import LeftSidebar from '@/components/BarComponents/LeftSidebar.vue'
import BottomCenter from '@/components/BarComponents/BottomCenter.vue';
import RightTip from './BarComponents/RightTip.vue';
const showBar = ref(true)

</script>

<template>
    <LeftSidebar  v-show="showBar" :showBar @hideAllBars="showBar = false"/>
    <BottomCenter  v-show="showBar" />
    <RightTip v-show="showBar" />
    <div class="ls-unhide" v-show="!showBar" @click="showBar = true">☰</div>
</template>

<style scoped>
.ls-unhide {
    position: absolute;
    background-color: gray;
    height: 30px;
    width: 30px;
    align-content: center;
    text-align: center;
    opacity: 0.2;
    left: 5px;
    bottom: 5px;
    cursor: pointer;
    border-radius: 5px;
}
</style>