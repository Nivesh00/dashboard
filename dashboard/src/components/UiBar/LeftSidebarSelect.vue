<script setup>
defineProps({
  expandSidebar: Boolean,
  expandDashboards: Boolean,
  expandMisc: Boolean,
  expandInfo: Boolean
})
</script>

<template>
    <Transition name="lss-slide-fade">
        <div v-if="expandSidebar" class="lss-items-wrapper">
            <div v-show="expandDashboards" class="lss-item lss-dashboards">
              <div class="lss-top">Dashboards</div>
              <RouterLink to="/home" class="lss-item-link">› Home</RouterLink>
            </div>
            <div v-show="expandMisc" class="lss-item lss-misc">
              <div class="lss-top">Miscellaneous</div>
              <RouterLink to="/misc" class="lss-item-link">› Misc</RouterLink>
            </div>
            <div v-show="expandInfo" class="lss-item lss-info">
              <div class="lss-top">Info</div>
              <RouterLink to="/info" class="lss-item-link">› About</RouterLink>
            </div>
        </div>
    </Transition>
</template>

<style scoped>
/*
  Enter and leave animations can use different
  durations and timing functions.
*/
.lss-slide-fade-enter-active {
  transition: all 0.5s ease-in;
}

.lss-slide-fade-leave-active {
  transition: all 0.5s ease-out;
}

.lss-slide-fade-enter-from,
.lss-slide-fade-leave-to {
  transform: translateX(-75vh);
  opacity: 0;
}
/**/
.lss-items-wrapper {
  position: absolute;
  width: 400px;
  left: 40px;
  height: 100vh;
}
.lss-item {
  height: 100vh;
  border-radius: 0 20px 20px 0;
}
.lss-dashboards {
  background-color: #00003f;
}
.lss-misc {
  background-color: #060c00;
}
.lss-info {
  background-color: #290f3b;
}
.lss-top {
  text-decoration-line: none;
  color: white;
  padding: 10px;
  width: 380px;
  float: right;
  right: 0;
  align-content: center;
  text-align: center;
}
.lss-item-link {
  text-decoration-line: none;
  color: gray;
  padding: 10px;
  width: 380px;
  float: right;
  right: 0;
  align-content: center;
}
.lss-item-link:hover {
  text-decoration-line: 1px solid white;
  color: white;
}
</style>