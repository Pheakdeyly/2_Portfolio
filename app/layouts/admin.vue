<script setup lang="ts">
const route = useRoute();

const navigation = [
  { label: "Overview", to: "/dashboard", icon: "▦" },
  { label: "My profile", to: "/about", icon: "◉" },
  { label: "Skills", to: "/skill", icon: "✳" },
  { label: "Contact", to: "/contact", icon: "✉" },
];
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-slate-100 md:flex">
    <aside
      class="hidden w-64 shrink-0 flex-col border-r border-slate-800/80 bg-slate-950/90 px-5 py-6 md:flex"
    >
      <NuxtLink to="/" class="text-xl font-bold tracking-tight text-white">
        Pheakdey<span class="text-blue-400">.</span>
      </NuxtLink>

      <p class="mb-3 mt-10 px-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
        Workspace
      </p>
      <nav aria-label="Dashboard navigation" class="space-y-1">
        <NuxtLink
          v-for="item in navigation"
          :key="item.to"
          :to="item.to"
          :aria-current="route.path === item.to ? 'page' : undefined"
          :class="[
            'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
            route.path === item.to
              ? 'bg-blue-500/10 text-blue-300'
              : 'text-slate-400 hover:bg-slate-900 hover:text-white',
          ]"
        >
          <span aria-hidden="true" class="w-5 text-center text-base">{{ item.icon }}</span>
          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="mt-auto rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
        <p class="text-sm font-semibold text-white">Preview mode</p>
        <p class="mt-1 text-xs leading-relaxed text-slate-400">
          This dashboard is a UI preview. No account is signed in.
        </p>
        <NuxtLink
          to="/login"
          class="mt-4 inline-flex text-sm font-medium text-blue-300 transition hover:text-blue-200"
        >
          Go to sign in <span aria-hidden="true" class="ml-1">→</span>
        </NuxtLink>
      </div>
    </aside>

    <div class="min-w-0 flex-1">
      <header
        class="flex items-center justify-between border-b border-slate-800/80 px-5 py-4 sm:px-8 md:px-10"
      >
        <NuxtLink to="/" class="text-lg font-bold text-white md:hidden">
          Pheakdey<span class="text-blue-400">.</span>
        </NuxtLink>
        <p class="hidden text-sm text-slate-400 md:block">Personal workspace</p>
        <div class="flex items-center gap-3">
          <span class="hidden text-sm text-slate-400 sm:inline">Preview account</span>
          <span
            aria-hidden="true"
            class="flex h-9 w-9 items-center justify-center rounded-full border border-blue-400/20 bg-blue-500/10 text-sm font-semibold text-blue-200"
          >
            P
          </span>
        </div>
      </header>

      <nav
        aria-label="Dashboard navigation"
        class="flex gap-1 overflow-x-auto border-b border-slate-800/80 px-4 py-2 md:hidden"
      >
        <NuxtLink
          v-for="item in navigation"
          :key="item.to"
          :to="item.to"
          :aria-current="route.path === item.to ? 'page' : undefined"
          :class="[
            'shrink-0 rounded-lg px-3 py-2 text-sm transition-colors',
            route.path === item.to
              ? 'bg-blue-500/10 text-blue-300'
              : 'text-slate-400 hover:text-white',
          ]"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <main class="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        <slot />
      </main>
    </div>
  </div>
</template>
