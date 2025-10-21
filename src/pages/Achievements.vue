<template>
  <section class="space-y-8">
    <h2 class="text-3xl font-bold mb-6">Achievements</h2>
    <div class="space-y-4">
      <div v-for="(ach, i) in achievements" :key="i"
           class="border border-gray-700 rounded-lg p-4 hover:bg-secondary transition">
        <h3 class="text-xl font-semibold">{{ ach.title }}</h3>
        <p class="text-gray-400">{{ ach.desc }}</p>
        <small class="text-gray-500">🏅 {{ ach.year }}</small>
      </div>
    </div>
  </section>
</template>

<script setup>
const achievements = [
  { title: "Finalist Jatim Cyber security Competition.", year: "2025" },
]
</script>