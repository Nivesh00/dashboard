<script setup>
import RightCard from './RightCard.vue';
import { ref } from 'vue';

const showCard = ref(false)

</script>

<template>
    <div class="rt-tip" @mouseover="showCard = true" @mouseleave="showCard = false">
        |||
        <RightCard :showCard />
    </div>
</template>

<style scoped>
.rt-tip {
    position: absolute;
    right: 0;
    height: 60vh;
    background-color: #188781;
    top: 20%;
    bottom: 20%;
    border-radius: 100px 0 0 100px;
    align-content: center;
    text-align: center;
    width: 40px;
    cursor: pointer;
    z-index: 1000;
}
</style>