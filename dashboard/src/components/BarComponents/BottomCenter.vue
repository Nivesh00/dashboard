<script setup>
import { ref } from 'vue';

const showBar = ref(true)
</script>

<template>
    <div v-show="showBar" class="bc-console">
    </div>
</template>

<style scoped>
</style>