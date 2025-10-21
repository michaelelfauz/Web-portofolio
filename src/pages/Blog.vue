<template>
  <section>
    <h2 class="text-3xl font-bold mb-6">Blog & Writeups</h2>
    <div v-for="post in posts" :key="post.id"
         class="border border-gray-700 p-4 rounded-lg mb-4 hover:bg-secondary transition">
      <h3 class="text-xl font-semibold">{{ post.title }}</h3>
      <p class="text-gray-400">{{ post.desc }}</p>
      <RouterLink :to="'/blog/'+post.id" class="text-sm text-gray-300 underline hover:text-white">Read more</RouterLink>
    </div>
  </section>
</template>

<script setup>
const posts = [
  { id: 1, title: "Heap Overflow in glibc", desc: "Deep dive into heap chunk metadata exploitation." },
  { id: 2, title: "Bypassing Filters in Web CTFs", desc: "Advanced techniques for payload obfuscation." },
]
</script>