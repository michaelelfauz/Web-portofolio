<template>
  <nav class="flex justify-between items-center px-8 py-4 border-b border-gray-700">
    <div class="flex items-center gap-2 text-white font-bold text-xl tracking-tight">
      <span>✨</span> Michael Elfauz
    </div>
    <div class="space-x-6 text-gray-300">
      <RouterLink
        v-for="link in links"
        :key="link.path"
        :to="link.path"
        class="hover:text-white transition-colors duration-300"
      >
        {{ link.name }}
      </RouterLink>
    </div>
  </nav>
</template>

<script setup>
const links = [
  { name: 'Home', path: '/' },
  { name: 'Achievements', path: '/achievements' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
]
</script>