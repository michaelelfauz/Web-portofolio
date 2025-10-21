<template>
  <section>
    <h2 class="text-3xl font-bold mb-6">Projects & Writeups</h2>
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="(proj, i) in projects" :key="i"
           class="border border-gray-700 rounded-lg p-4 hover:bg-secondary transition">
        <h3 class="text-lg font-semibold">{{ proj.name }}</h3>
        <p class="text-gray-400 mb-2">{{ proj.desc }}</p>
        <a :href="proj.link" target="_blank"
           class="text-sm underline text-gray-300 hover:text-white">View Project</a>
      </div>
    </div>
  </section>
</template>

<script setup>
const projects = [
  { name: "ROP Practice", desc: "Custom challenge for Return Oriented Programming.", link: "#" },
  { name: "Web Exploit Notes", desc: "List of vulnerabilities found during CTFs.", link: "#" },
  { name: "Crypto Scripts", desc: "Python tools for automating crypto challenges.", link: "#" },
]
</script>