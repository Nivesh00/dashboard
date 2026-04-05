<script setup>
import { ref } from 'vue';
import LeftSidebar from '@/components/UiBar/LeftSidebar.vue'
import BottomCenter from '@/components/UiBar/BottomCenter.vue';
import RightTip from '@/components/UiBar/RightTip.vue';
import { setupMap } from '@/lib/Map/map';
import { onMounted } from 'vue';

const showBar = ref(true)

onMounted(() => {
    setupMap()
})

</script>

<template>
    <div id="map"></div>
    <LeftSidebar class="sdds" v-show="showBar" :showBar @hideAllBars="showBar = false"/>
    <BottomCenter  v-show="showBar" />
    <RightTip v-show="showBar" />
    <div class="ls-unhide" v-show="!showBar" @click="showBar = true">☰</div>
</template>

<style>
@import 'leaflet/dist/leaflet.css';
#map {
  height: 100vh;
  width: 100vw;
}
.leaflet-control-layers {
    position: absolute;
    right: 40px;
}
.leaflet-control-layers-list {
    width: 200px;
}
</style>

<style scoped>
.ls-unhide {
    position: absolute;
    background-color: gray;
    height: 30px;
    width: 30px;
    align-content: center;
    text-align: center;
    opacity: 0.7;
    left: 5px;
    bottom: 5px;
    cursor: pointer;
    border-radius: 5px;
    z-index: 1000;
}
</style>