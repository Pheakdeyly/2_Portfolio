<script setup lang="ts">
import Footer from "~/components/portfolio/Footer.vue";
import Navbar from "~/components/portfolio/Navbar.vue";
</script>

<template>
  <div
    class="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-500 selection:text-white"
  >
    <Navbar />

    <div
      aria-hidden="true"
      class="pointer-events-none fixed inset-0 overflow-hidden"
    >
      <div
        class="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl"
      />
      <div
        class="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-indigo-600/10 blur-3xl"
      />
    </div>

    <main
      class="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-24 lg:px-8"
    >
      <section
        id="about"
        aria-labelledby="about-heading"
        class="grid grid-cols-1 gap-12 md:grid-cols-[22rem_minmax(0,1fr)] md:items-center lg:gap-16"
      >
        <div class="group relative mx-auto w-full max-w-xs md:max-w-none">
          <div
            aria-hidden="true"
            class="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-cyan-400 opacity-75 blur transition duration-500 group-hover:opacity-100"
          />
          <div
            class="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-2 shadow-2xl"
          >
            <img
              src="/images/Pic2.png"
              alt="Portrait of the portfolio owner"
              decoding="async"
              class="h-full w-full rounded-xl object-cover object-center transition duration-500 hover:scale-[1.02]"
            />
          </div>
        </div>

        <div class="flex flex-col justify-center space-y-6">
          <div>
            <span
              class="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-400 backdrop-blur-md"
            >
              <span
                aria-hidden="true"
                class="h-2 w-2 animate-pulse rounded-full bg-blue-400 motion-reduce:animate-none"
              />
              Available for Opportunities
            </span>
            <h1
              id="about-heading"
              class="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
            >
              About
              <span
                class="bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent"
              >
                Myself
              </span>
            </h1>
            <p class="mt-2 text-lg font-semibold tracking-wide text-blue-400 sm:text-xl">
              Frontend &amp; Web Developer Engineer
            </p>
          </div>

          <p class="text-base leading-relaxed text-slate-300 sm:text-lg">
            I am a passionate IT student specializing in modern web development
            engineering. I build performant web applications, craft clean
            frontend architectures with Vue and Nuxt, and continually expand my
            backend engineering toolkit. I turn complex logic into intuitive
            user experiences and thrive on solving technical challenges
            step-by-step.
          </p>

          <div
            class="grid grid-cols-2 gap-4 border-y border-slate-800/80 py-4 sm:grid-cols-3"
          >
            <div>
              <span class="block text-xs uppercase tracking-wider text-slate-400">
                Main Tech
              </span>
              <span class="text-sm font-semibold text-slate-200">
                Vue.js / Nuxt / Tailwind
              </span>
            </div>
            <div>
              <span class="block text-xs uppercase tracking-wider text-slate-400">
                Focus
              </span>
              <span class="text-sm font-semibold text-slate-200">
                Frontend Architecture
              </span>
            </div>
            <div class="col-span-2 sm:col-span-1">
              <span class="block text-xs uppercase tracking-wider text-slate-400">
                Location
              </span>
              <span class="text-sm font-semibold text-slate-200">
                Phnom Penh, KH
              </span>
            </div>
          </div>

          <div class="flex flex-col gap-4 sm:flex-row sm:items-center">
            <NuxtLink
              to="/skill"
              class="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3.5 text-center text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition duration-200 hover:from-blue-500 hover:to-indigo-500 hover:shadow-blue-500/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 active:scale-[0.98] sm:text-base"
            >
              Explore Skills
            </NuxtLink>
            <NuxtLink
              to="/contact"
              class="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3.5 text-center text-sm font-semibold text-slate-200 transition duration-200 hover:border-blue-500/50 hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 active:scale-[0.98] sm:text-base"
            >
              Contact Me
            </NuxtLink>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
</template>
