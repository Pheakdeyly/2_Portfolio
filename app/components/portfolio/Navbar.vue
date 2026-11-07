<template>
  <header class="border border-slate-950">
    <nav class="flex items-center justify-between p-4">
      <ul class="p-3 text-3xl font-bold text-white">
        Developer <span class="text-blue-600">X</span>
      </ul>
      <div class="text-xl gap-9 flex text-white hidden md:flex">
        <NuxtLink
          to="/#home"
          class="transition hover:text-blue-600"
        >
          Home
        </NuxtLink>

        <NuxtLink
          to="/about"
          class="transition hover:text-blue-600"
        >
          About Me
        </NuxtLink>

        <NuxtLink
          to="/skill"
          class="transition hover:text-blue-600"
        >
          Skills
        </NuxtLink>

        <NuxtLink
          to="/contact"
          class="transition hover:text-blue-600"
        >
          Contact
        </NuxtLink>
      </div>
      <div class="flex items-center gap-3">
        <NuxtLink to="/about" class="hidden md:inline-block">
          <button class="text-white py-1.5 px-10 rounded-md bg-blue-600 transition hover:bg-blue-800">
            Let's talk
          </button>
        </NuxtLink>
        <img
          @click="toggleMobile"
          class="w-8 block md:hidden cursor-pointer"
          src="https://img.icons8.com/?size=100&id=83195&format=png&color=000000"
          alt="Menu"
        />
      </div>
    </nav>
  </header>
  <ul
    class="flex md:hidden bg-blue-900 flex-col gap-5 text-xl overflow-hidden transition-all duration-200 ease-in-out p-4"
    :class="isMobile ? 'max-h-96' : 'max-h-0 !p-0'"
  >
    <NuxtLink to="/#home" class="transition hover:text-blue-800 hover:underline">Home</NuxtLink>
    <NuxtLink to="/about" class="transition hover:text-blue-800 hover:underline">About Me</NuxtLink>
    <NuxtLink to="/skill" class="transition hover:text-blue-800 hover:underline">Skills</NuxtLink>
    <NuxtLink to="/#contact" class="transition hover:text-blue-800 hover:underline">Contact</NuxtLink>
    <NuxtLink to="/about" class="pt-2">
      <button class="w-full text-white py-2 px-6 rounded-md bg-blue-600 transition hover:bg-blue-800">
        Let's talk
      </button>
    </NuxtLink>
  </ul>
</template>
<script setup lang="ts">
const isMobile = ref<boolean>(false)

function toggleMobile() {
  isMobile.value = !isMobile.value
}
</script>