<template>
  <section class="flex flex-col items-center justify-center min-h-screen text-center space-y-6">
    <h1 class="text-5xl font-extrabold text-white animate-glow">
      Hi, I’m Michael Elfauz
    </h1>
    <p class="max-w-2xl text-gray-300">
      I’m a CTF player
      <span class="text-white font-semibold">Web Exploitation</span>, 
      <span class="text-white font-semibold">Reversing</span>, and 
      <span class="text-white font-semibold">Pwn</span>.
      <br />
      This is my personal portfolio showcasing achievements, writeups, and projects.
    </p>
    <div class="flex gap-4 mt-4">
      <RouterLink 
        to="/portfolio" 
        class="bg-white text-black px-5 py-2 rounded-md font-semibold hover:bg-gray-200 transition-all duration-300"
      >
        View Portfolio
      </RouterLink>
      <RouterLink 
        to="/contact" 
        class="border border-gray-400 text-gray-300 px-5 py-2 rounded-md hover:bg-gray-700 transition-all duration-300"
      >
        Contact Me
      </RouterLink>
    </div>
  </section>
</template>

<script setup>
// Tidak perlu import apapun jika RouterLink sudah tersedia secara global (Vue Router 4)
</script>

<style scoped>
@keyframes glow {
  0%, 100% {
    text-shadow: 0 0 10px #0ff, 0 0 20px #0ff;
  }
  50% {
    text-shadow: 0 0 20px #00b4d8, 0 0 30px #00b4d8;
  }
}

.animate-glow {
  animation: glow 2.5s ease-in-out infinite alternate;
}
</style>