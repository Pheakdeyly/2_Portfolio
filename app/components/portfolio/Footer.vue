<template>
  <footer class="border-t border-slate-800 bg-slate-950 text-white">
    <div
      class="mx-auto max-w-7xl px-5 py-10 sm:px-8 md:flex md:items-center md:justify-between md:py-12"
    >
      <div class="max-w-sm">
        <NuxtLink
          to="/#home"
          class="inline-flex items-center gap-1 text-2xl font-bold tracking-tight"
        >
          Developer <span class="text-blue-500">X</span>
        </NuxtLink>
        <p class="mt-3 text-sm leading-relaxed text-slate-400">
          Thanks for visiting my portfolio. Have a question or an idea? I'd be
          happy to hear from you.
        </p>
        <a
          href="mailto:lypheakdey42@gmail.com"
          class="mt-4 inline-flex items-center gap-2 text-sm font-medium text-blue-400 transition hover:text-blue-300"
        >
          lypheakdey42@gmail.com
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      <nav aria-label="Footer navigation" class="mt-8 md:mt-0">
        <p class="text-sm font-semibold text-slate-200">Explore</p>
        <ul class="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
          <li>
            <NuxtLink to="/#home" class="transition hover:text-blue-400">
              Home
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/#about" class="transition hover:text-blue-400">
              About
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/#skills" class="transition hover:text-blue-400">
              Skills
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/#contact" class="transition hover:text-blue-400">
              Contact
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>

    <div class="border-t border-slate-800/80">
      <div
        class="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-4 text-xs text-slate-500 sm:px-8 md:flex-row md:items-center md:justify-between"
      >
        <p>© 2026 Developer X. All rights reserved.</p>
        <p>
          Made by
          <span class="font-medium text-slate-300">L, Pheakdey</span>
        </p>
      </div>
    </div>
  </footer>
</template>
