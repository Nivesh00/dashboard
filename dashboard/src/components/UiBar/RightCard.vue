<script setup>

defineProps({
    showCard: Boolean
})
</script>

<template>
    <Transition name="rc-transition">
        <div v-if="showCard" class="rc-card">
            <div class="rc-edge">|||</div>
            <div class="rc-content-wrapper"></div>
        </div>
    </Transition>
</template>

<style scoped>
.rc-card {
    width: 60vw;
    height: 85vh;
    top: -20%;
    bottom: 0;
    position: absolute;
    right: 0;
    display: grid;
    grid-template-columns: 40px auto;
}
.rc-transition-enter-active {
    transition: width 0.4s ease-in;

}
.rc-transition-leave-active {
    transition: width 0.4s ease-out;
}
.rc-transition-enter-from,
.rc-transition-leave-to {
    width: 20px;
}
.rc-edge {
    position: relative;
    background-color: #188781;
    top: 15%;
    border-radius: 100px 0 0 100px;
    align-content: center;
    text-align: center;
    width: 40px;
    height:  60vh;
    cursor: pointer;
}
.rc-content-wrapper {
    background-color: #188781;
    border-radius: 50px 0 0 50px;
}
</style>