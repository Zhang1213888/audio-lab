<script setup>
import SideNav from './components/SideNav.vue'
</script>

<template>
  <SideNav />
  <main class="main">
    <router-view />
  </main>
</template>

<style scoped>
.main {
  flex: 1;
  overflow-y: auto;
  background: var(--bg);
}
</style>
