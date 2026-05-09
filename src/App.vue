<script setup lang="ts">
import { useI18n } from 'vue-i18n';
const { locale } = useI18n();
</script>

<template>
  <div class="min-h-screen bg-[#F6F7F9] text-[#1D1D1F] font-sans overflow-x-hidden pb-12">
    <router-view v-slot="{ Component }">
      <transition 
        name="fade" 
        mode="out-in"
      >
        <component :is="Component" />
      </transition>
    </router-view>
  </div>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

body {
  margin: 0;
  padding: 0;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

::-webkit-scrollbar {
  display: none;
}
</style>
