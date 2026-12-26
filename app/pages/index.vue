<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import Footer from "~/components/portfolio/Footer.vue";
import Navbar from "~/components/portfolio/Navbar.vue";
import { skillCategories as categories, skills } from "~/data/Skill";
import { socialLinks } from "~/data/message";

const activeCategory = ref("all");
const sortBy = ref("proficiency");
const pageRoot = ref<HTMLElement | null>(null);
let revealObserver: IntersectionObserver | undefined;

const filteredSkills = computed(() => {
  const visibleSkills =
    activeCategory.value === "all"
      ? [...skills]
      : skills.filter((skill) => skill.category === activeCategory.value);

  return visibleSkills.sort((first, second) =>
    sortBy.value === "name"
      ? first.name.localeCompare(second.name)
      : second.percentage - first.percentage,
  );
});

onMounted(() => {
  const revealElements =
    pageRoot.value?.querySelectorAll<HTMLElement>("[data-reveal]");

  if (
    !revealElements?.length ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    revealElements?.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
  );

  revealElements.forEach((element) => revealObserver?.observe(element));
  pageRoot.value?.classList.add("motion-ready");
});

onBeforeUnmount(() => revealObserver?.disconnect());
</script>

<template>
  <div ref="pageRoot" class="min-h-screen bg-slate-950 text-white">
    <Navbar />
    <main class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section
        id="home"
        class="flex flex-col-reverse items-center gap-10 md:flex-row md:items-center md:justify-between"
      >
        <div class="w-full md:w-1/2" data-reveal>
          <div
            class="mb-4 text-4xl font-bold text-blue-600 sm:text-5xl lg:text-6xl"
          >
            _________
          </div>
          <h1 class="text-5xl font-bold leading-none sm:text-6xl lg:text-7xl">
            Hello<span class="text-blue-600">!</span>
          </h1>

          <h2
            class="mt-3 text-5xl font-bold leading-none sm:text-6xl lg:text-7xl"
          >
            I'm <span class="text-blue-600">L,</span>Pheakdey<span
              class="text-blue-600"
              >|</span
            >
          </h2>

          <div class="mt-5 text-lg sm:text-2xl lg:text-3xl">
            Software,
            <span class="font-bold text-blue-600 underline">Web Designer</span>
          </div>

          <p
            class="mt-4 max-w-xl text-base text-gray-300 sm:text-lg lg:text-xl"
          >
            As a software and web developer, I design and build modern,
            high-performing web applications that blend intuitive user
            interfaces with robust backend architectures.
          </p>

          <ul class="mt-6 flex items-center gap-4 sm:gap-6">
            <li v-for="social in socialLinks" :key="social.name">
              <img
                class="h-10 w-10 object-contain sm:h-12 sm:w-12"
                :src="social.icon"
                :alt="social.name"
              />
            </li>
          </ul>
        </div>

        <div
          class="flex w-full justify-center md:w-1/2 md:justify-end"
          data-reveal
          data-reveal-delay="1"
        >
          <div
            class="group relative h-[21rem] w-64 sm:h-[28rem] sm:w-80 md:h-[34rem] md:w-[27rem]"
          >
            <div
              aria-hidden="true"
              class="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-blue-500/30 via-indigo-500/15 to-cyan-400/25 blur-2xl transition-opacity duration-700 group-hover:opacity-90 motion-reduce:transition-none"
            ></div>
            <div
              aria-hidden="true"
              class="absolute inset-2 translate-x-3 translate-y-3 rotate-3 rounded-[2rem] border border-cyan-300/25 bg-gradient-to-br from-blue-500/20 to-indigo-500/10 transition-transform duration-700 group-hover:translate-x-4 group-hover:translate-y-4 group-hover:rotate-[4deg] motion-reduce:transition-none"
            ></div>
            <div
              class="absolute inset-0 overflow-hidden rounded-[1.75rem] border border-white/15 bg-slate-900 shadow-2xl shadow-blue-950/50"
            >
              <img
                src="/images/Pic2.png"
                alt="Pheakdey in his workspace"
                class="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
              />
              <div
                aria-hidden="true"
                class="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-slate-950/10"
              ></div>
              <div
                class="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-7"
              >
                <div>
                  <p class="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                    Developer &amp; Designer
                  </p>
                  <p class="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
                    L, Pheakdey
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  class="mb-1 rounded-lg border border-white/20 bg-white/10 px-2.5 py-1.5 font-mono text-sm font-semibold text-white backdrop-blur-md"
                  >&lt;/&gt;</span
                >
              </div>
            </div>
            <div
              class="absolute -left-3 top-8 flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/85 px-3 py-2 text-xs font-medium text-slate-100 shadow-lg shadow-black/20 backdrop-blur-xl sm:-left-6 sm:px-4 sm:text-sm"
            >
              <span
                aria-hidden="true"
                class="h-2 w-2 rounded-full bg-emerald-400"
              ></span>
              Open to opportunities
            </div>
            <div
              class="absolute -bottom-4 right-3 rounded-xl border border-blue-400/20 bg-slate-950/90 px-4 py-2.5 text-xs font-semibold tracking-wide text-slate-200 shadow-xl shadow-black/20 backdrop-blur-xl sm:right-6 sm:text-sm"
            >
              <span class="text-blue-300">Vue.js</span>
              <span class="mx-1.5 text-slate-500">/</span>
              <span class="text-cyan-300">Nuxt.js</span>
            </div>
          </div>
        </div>
      </section>
    </main>
    <div
      class="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-500 selection:text-white"
    >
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
          <div
            class="group relative mx-auto w-full max-w-xs md:max-w-none"
            data-reveal
          >
            <div
              aria-hidden="true"
              class="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-cyan-400 opacity-75 blur transition duration-500 group-hover:opacity-100"
            />
            <div
              class="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-2 shadow-2xl"
            >
              <img
                src="/images/Pic.png"
                alt="Portrait of the portfolio owner"
                decoding="async"
                class="h-full w-full rounded-xl object-cover object-center transition-transform duration-500 hover:scale-[1.02] motion-reduce:transition-none"
              />
            </div>
          </div>

          <div
            class="flex flex-col justify-center space-y-6"
            data-reveal
            data-reveal-delay="1"
          >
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
              <p
                class="mt-2 text-lg font-semibold tracking-wide text-blue-400 sm:text-xl"
              >
                Frontend &amp; Web Developer Engineer
              </p>
            </div>

            <p class="text-base leading-relaxed text-slate-300 sm:text-lg">
              I am a passionate IT student specializing in modern web
              development engineering. I build performant web applications,
              craft clean frontend architectures with Vue and Nuxt, and
              continually expand my backend engineering toolkit. I turn complex
              logic into intuitive user experiences and thrive on solving
              technical challenges step-by-step.
            </p>

            <div
              class="grid grid-cols-2 gap-4 border-y border-slate-800/80 py-4 sm:grid-cols-3"
            >
              <div>
                <span
                  class="block text-xs uppercase tracking-wider text-slate-400"
                >
                  Main Tech
                </span>
                <span class="text-sm font-semibold text-slate-200">
                  Vue.js / Nuxt / Tailwind
                </span>
              </div>
              <div>
                <span
                  class="block text-xs uppercase tracking-wider text-slate-400"
                >
                  Focus
                </span>
                <span class="text-sm font-semibold text-slate-200">
                  Frontend Architecture
                </span>
              </div>
              <div class="col-span-2 sm:col-span-1">
                <span
                  class="block text-xs uppercase tracking-wider text-slate-400"
                >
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
    </div>

    <div
      class="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-500 selection:text-white"
    >
      <!-- Ambient Background Glow -->
      <div class="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          class="absolute -top-40 left-1/2 -translate-x-1/2 h-96 w-[40rem] rounded-full bg-blue-600/10 blur-3xl"
        ></div>
        <div
          class="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-indigo-600/10 blur-3xl"
        ></div>
      </div>
      <main
        class="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8"
      >
        <section aria-labelledby="skills-heading">
          <!-- Header Section -->
          <div class="mx-auto max-w-2xl text-center" data-reveal>
            <span
              class="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-400 backdrop-blur-md"
            >
              Technical Expertise
            </span>
            <h1
              id="skills-heading"
              class="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl"
            >
              My
              <span
                class="bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent"
              >
                Skills
              </span>
            </h1>
            <p class="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
              Technologies, frameworks, and core competencies I utilize to
              construct modern, scalable web platforms.
            </p>
          </div>

          <!-- Filter & Control Bar -->
          <div
            class="mx-auto mt-10 flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row"
            data-reveal
            data-reveal-delay="1"
          >
            <!-- Category Pills -->
            <div class="flex flex-wrap items-center justify-center gap-2">
              <button
                v-for="cat in categories"
                :key="cat.id"
                @click="activeCategory = cat.id"
                :class="[
                  'rounded-xl px-4 py-2 text-sm font-medium transition duration-200',
                  activeCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                    : 'border border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200',
                ]"
              >
                {{ cat.label }}
              </button>
            </div>

            <!-- Sort Select Dropdown -->
            <div class="flex items-center gap-2 text-sm text-slate-400">
              <span>Sort by:</span>
              <select
                v-model="sortBy"
                class="rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-slate-200 backdrop-blur-md focus:border-blue-500 focus:outline-none"
              >
                <option value="proficiency">Highest Proficiency</option>
                <option value="name">Alphabetical</option>
              </select>
            </div>
          </div>

          <!-- Skills Grid with Transition Group -->
          <TransitionGroup
            tag="ul"
            name="skill-list"
            class="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2"
            data-reveal
          >
            <li
              v-for="skill in filteredSkills"
              :key="skill.name"
              class="group relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/40 p-5 backdrop-blur-md transition-[transform,border-color,background-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-blue-500/40 hover:bg-slate-900/80 hover:shadow-xl hover:shadow-blue-500/5 motion-reduce:transition-none"
            >
              <div class="flex items-center gap-4">
                <!-- Skill Icon Container -->
                <div
                  class="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-950/80 p-2.5 transition duration-300 group-hover:border-blue-500/30 group-hover:bg-slate-900"
                >
                  <img
                    :src="skill.icon"
                    :alt="`${skill.name} icon`"
                    loading="lazy"
                    class="h-8 w-8 object-contain transition duration-300 group-hover:scale-110"
                  />
                </div>

                <!-- Skill Details -->
                <div class="w-full">
                  <div class="mb-2 flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <span class="text-base font-bold text-slate-100">
                        {{ skill.name }}
                      </span>
                      <span
                        class="rounded-md border border-slate-700/50 bg-slate-800/80 px-2 py-0.5 text-[10px] font-semibold text-slate-400"
                      >
                        {{ skill.level }}
                      </span>
                    </div>
                    <span class="text-sm font-semibold text-blue-400">
                      {{ skill.percentage }}%
                    </span>
                  </div>

                  <!-- Animated Progress Bar -->
                  <div
                    class="h-2.5 w-full overflow-hidden rounded-full bg-slate-800/80 p-0.5"
                    role="progressbar"
                    :aria-label="`${skill.name} proficiency`"
                    :aria-valuenow="skill.percentage"
                    aria-valuemin="0"
                    aria-valuemax="100"
                  >
                    <div
                      class="h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400 transition-all duration-700 ease-out"
                      :style="{ width: `${skill.percentage}%` }"
                    />
                  </div>
                </div>
              </div>
            </li>
          </TransitionGroup>

          <!-- CTA Banner -->
          <div
            class="relative mx-auto mt-20 max-w-5xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/60 p-8 backdrop-blur-md sm:p-12"
            data-reveal
            data-reveal-delay="1"
          >
            <div
              class="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl"
            ></div>

            <div
              class="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"
            >
              <div>
                <span
                  class="text-xs font-semibold uppercase tracking-wider text-blue-400"
                  >Collaborate</span
                >
                <h2 class="mt-1 text-2xl font-bold text-white sm:text-3xl">
                  Let’s build something
                  <span
                    class="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"
                    >together.</span
                  >
                </h2>
                <p
                  class="mt-2 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base"
                >
                  Have a web development project or feature in mind? Feel free
                  to reach out anytime.
                </p>
              </div>
              <NuxtLink
                to="/contact"
                class="inline-flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-500/25 transition duration-200 hover:from-blue-500 hover:to-indigo-500 hover:shadow-blue-500/40 active:scale-[0.98]"
              >
                Get in touch
                <span
                  aria-hidden="true"
                  class="ml-2 transition-transform duration-200 group-hover:translate-x-1"
                  >→</span
                >
              </NuxtLink>
            </div>
          </div>
        </section>
      </main>
    </div>

    <Footer />
  </div>
</template>

<style scoped>
.skill-list-move,
.skill-list-enter-active,
.skill-list-leave-active {
  transition:
    opacity 350ms ease,
    transform 450ms cubic-bezier(0.22, 1, 0.36, 1);
}
.skill-list-enter-from,
.skill-list-leave-to {
  opacity: 0;
  transform: translateY(12px);
}
.skill-list-leave-active {
  position: absolute;
}

.motion-ready [data-reveal] {
  opacity: 0;
  transform: translate3d(0, 1rem, 0);
  transition:
    opacity 650ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 650ms cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: 0ms;
}

.motion-ready [data-reveal][data-reveal-delay="1"] {
  transition-delay: 120ms;
}

.motion-ready [data-reveal].is-visible {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

@media (prefers-reduced-motion: reduce) {
  .skill-list-move,
  .skill-list-enter-active,
  .skill-list-leave-active {
    transition: none;
  }

  .motion-ready [data-reveal] {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
</style>
