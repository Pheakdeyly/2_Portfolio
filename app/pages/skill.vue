<script setup lang="ts">
import { ref, computed } from "vue";
import Footer from "~/components/portfolio/Footer.vue";
import Navbar from "~/components/portfolio/Navbar.vue";

interface Skill {
  name: string;
  percentage: number;
  category: "frontend" | "languages" | "tools";
  level: string;
  icon: string;
}

const activeCategory = ref<string>("all");
const sortBy = ref<string>("proficiency"); // 'proficiency' | 'name'

const categories = [
  { id: "all", label: "All Skills" },
  { id: "frontend", label: "Frontend" },
  { id: "languages", label: "Languages" },
  { id: "tools", label: "Tools & Workflow" },
];

const skills: Skill[] = [
  {
    name: "HTML5",
    percentage: 85,
    category: "frontend",
    level: "Proficient",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "CSS3",
    percentage: 80,
    category: "frontend",
    level: "Proficient",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  {
    name: "Tailwind CSS",
    percentage: 85,
    category: "frontend",
    level: "Proficient",
    icon: "https://img.icons8.com/?size=100&id=x7XMNGh2vdqA&format=png&color=000000",
  },
  {
    name: "Vue.js",
    percentage: 75,
    category: "frontend",
    level: "Intermediate",
    icon: "https://img.icons8.com/?size=100&id=rY6agKizO9eb&format=png&color=000000",
  },
  {
    name: "JavaScript",
    percentage: 70,
    category: "frontend",
    level: "Intermediate",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "C++",
    percentage: 65,
    category: "languages",
    level: "Intermediate",
    icon: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/ISO_C%2B%2B_Logo.svg/1280px-ISO_C%2B%2B_Logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail",
  },
  {
    name: "Git & GitHub",
    percentage: 75,
    category: "tools",
    level: "Proficient",
    icon: "https://img.icons8.com/?size=100&id=3tC9EQumUAuq&format=png&color=000000",
  },
  {
    name: "Bootstrap",
    percentage: 60,
    category: "frontend",
    level: "Proficient",
    icon: "https://img.icons8.com/?size=100&id=PndQWK6M1Hjo&format=png&color=000000",
  },
  {
    name: "Nuxt.js",
    percentage: 50,
    category: "frontend",
    level: "learning",
    icon: "https://img.icons8.com/?size=100&id=RMPOPCHeTMeF&format=png&color=000000",
  }
];

const filteredSkills = computed(() => {
  let result = [...skills];
  
  // Filter by category
  if (activeCategory.value !== "all") {
    result = result.filter((s) => s.category === activeCategory.value);
  }

  // Sort items
  result.sort((a, b) => {
    if (sortBy.value === "proficiency") {
      return b.percentage - a.percentage;
    } else {
      return a.name.localeCompare(b.name);
    }
  });

  return result;
});
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-500 selection:text-white">
    <!-- Ambient Background Glow -->
    <div class="fixed inset-0 pointer-events-none overflow-hidden">
      <div class="absolute -top-40 left-1/2 -translate-x-1/2 h-96 w-[40rem] rounded-full bg-blue-600/10 blur-3xl"></div>
      <div class="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-indigo-600/10 blur-3xl"></div>
    </div>

    <Navbar />

    <main class="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <section aria-labelledby="skills-heading">
        <!-- Header Section -->
        <div class="mx-auto max-w-2xl text-center">
          <span class="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-400 backdrop-blur-md">
            Technical Expertise
          </span>
          <h1
            id="skills-heading"
            class="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl"
          >
            My <span class="bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">Skills</span>
          </h1>
          <p class="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
            Technologies, frameworks, and core competencies I utilize to construct modern, scalable web platforms.
          </p>
        </div>

        <!-- Filter & Control Bar -->
        <div class="mt-10 flex flex-col items-center justify-between gap-4 sm:flex-row max-w-5xl mx-auto">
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
                  : 'border border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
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
              class="rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-slate-200 focus:border-blue-500 focus:outline-none backdrop-blur-md"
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
        >
          <li
            v-for="skill in filteredSkills"
            :key="skill.name"
            class="group relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/40 p-5 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-slate-900/80 hover:shadow-xl hover:shadow-blue-500/5"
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
                    <span class="text-base font-bold text-slate-100">{{ skill.name }}</span>
                    <span class="rounded-md bg-slate-800/80 px-2 py-0.5 text-[10px] font-semibold text-slate-400 border border-slate-700/50">
                      {{ skill.level }}
                    </span>
                  </div>
                  <span class="text-sm font-semibold text-blue-400">{{ skill.percentage }}%</span>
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
        >
          <div class="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl"></div>
          
          <div class="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <span class="text-xs font-semibold uppercase tracking-wider text-blue-400">Collaborate</span>
              <h2 class="mt-1 text-2xl font-bold sm:text-3xl text-white">
                Let’s build something <span class="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">together.</span>
              </h2>
              <p class="mt-2 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
                Have a web development project or feature in mind? Feel free to reach out anytime.
              </p>
            </div>
            <NuxtLink
              to="/contact"
              class="inline-flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-500/25 transition duration-200 hover:from-blue-500 hover:to-indigo-500 hover:shadow-blue-500/40 active:scale-[0.98]"
            >
              Get in touch
              <span aria-hidden="true" class="ml-2 transition-transform duration-200 group-hover:translate-x-1">→</span>
            </NuxtLink>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
</template>

<style scoped>
.skill-list-move,
.skill-list-enter-active,
.skill-list-leave-active {
  transition: all 0.4s ease;
}
.skill-list-enter-from,
.skill-list-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
.skill-list-leave-active {
  position: absolute;
}
</style>