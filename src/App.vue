<template>
  <div class="min-h-screen flex flex-col bg-primary text-accent transition-all">
    <Navbar />

    <transition name="fade" mode="out-in">
      <main class="flex-grow container mx-auto px-6 py-12">
        <router-view />
      </main>
    </transition>

    <Footer />
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
</script>

<style>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.6s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>