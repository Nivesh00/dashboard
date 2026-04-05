<script setup>
import { ref } from 'vue';
import LSSelect from './LeftSidebarSelect.vue';

defineProps({
    showBar: Boolean
})
const hideAllBars = defineEmits(['hideAllBars'])

const expandSidebar = ref(false)

const expandDashboards = ref(false)
const expandMisc = ref(false)
const expandInfo = ref(false)

function expandItem(item = null){
    expandDashboards.value = false
    expandMisc.value = false
    expandInfo.value = false

    if (item != null) {
        expandSidebar.value = true
        if (item == 'dashboards') expandDashboards.value = true
        else if (item == 'misc') expandMisc.value = true
        else if (item == 'info') expandInfo.value = true
    }
}

</script>

<template>
    <div class="ls-wrapper" @mouseover="showSidebar = true" @mouseleave="expandSidebar = false">
        <div class="ls-item ls-dashboards ls-top" @mouseover="expandItem('dashboards')">🖥️</div>
        <div class="ls-item ls-misc" @mouseover="expandItem('misc')">⚙️</div>
        <div class="ls-item ls-info" @mouseover="expandItem('info')">ⓘ</div>
        <div class="ls-item ls-hide ls-bottom" @click="hideAllBars('hideAllBars')">❮❮</div>
        <LSSelect :expandSidebar :expandDashboards :expandMisc :expandInfo />
    </div>
</template>

<style scoped>
.ls-wrapper {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    height: 100vh;
    cursor: pointer;
    width: 40px;
    display: grid;
    grid-template-rows: 30% 30% 30% 10%;
    padding: 0;
    margin: 0;
    z-index: 1000;
}
.ls-item{
    text-align: center;
    align-content: center;
}
.ls-dashboards {
    background-color: #00003f;
}
.ls-misc {
    background-color: #060c00;
}
.ls-info{
    background-color:#290f3b;
}
.ls-hide {
    background-color: #3f0000;
}

</style>