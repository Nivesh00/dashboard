<script setup>
import { ref } from 'vue';

const showBar = ref(true)
</script>

<template>
    <div v-show="showBar" class="bc-console">
    </div>
</template>

<style scoped>
.bc-console {
    position: absolute;
    bottom: 0;
    margin-left: 20%;
    margin-right: 20%;
    width: 60%;
    height: 60px;
    border-radius: 20px 20px 0 0;
    background-color: black;
    text-align: center;
    align-content: center;
    opacity: 0.5;
    z-index: 1000;

}
</style>