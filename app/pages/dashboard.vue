<script setup lang="ts">
import { skills } from "~/data/Skill";
import { projects } from "~/data/project";

definePageMeta({
  layout: "admin",
});

const overview = [
  {
    label: "Skills listed",
    value: String(skills.length).padStart(2, "0"),
    detail: "Across three categories",
    icon: "✳",
    accent: "text-blue-300 bg-blue-400/10",
  },
  {
    label: "Core stack",
    value: "Vue",
    detail: "Nuxt.js · Tailwind CSS",
    icon: "</>",
    accent: "text-cyan-300 bg-cyan-400/10",
  },
  {
    label: "Availability",
    value: "Open",
    detail: "For new opportunities",
    icon: "↗",
    accent: "text-emerald-300 bg-emerald-400/10",
  },
  {
    label: "Featured projects",
    value: String(projects.filter((project) => project.featured).length),
    detail: projects[0]?.title ?? "No projects added yet",
    icon: "◇",
    accent: "text-violet-300 bg-violet-400/10",
  },
];

const sections = [
  {
    title: "Profile",
    description: "Your introduction and background",
    to: "/about",
    action: "View profile",
  },
  {
    title: "Skills",
    description: "Technologies and areas of focus",
    to: "/skill",
    action: "View skills",
  },
  {
    title: "Contact",
    description: "Ways to get in touch",
    to: "/contact",
    action: "View contact",
  },
];
</script>

<template>
  <div>
    <div
      class="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
    >
      <div>
        <p class="text-sm font-semibold uppercase tracking-[0.18em] text-blue-400">
          Overview
        </p>
        <h1 class="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Your portfolio
        </h1>
        <p class="mt-2 text-slate-400">
          A quick look at the information shown on your public site.
        </p>
      </div>
      <NuxtLink
        to="/"
        class="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-blue-400/40 hover:text-white sm:self-auto"
      >
        View live portfolio <span aria-hidden="true">↗</span>
      </NuxtLink>
    </div>

    <div
      class="mb-8 flex gap-3 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-4 text-sm leading-relaxed text-amber-100/90"
      role="note"
    >
      <span aria-hidden="true" class="mt-0.5 text-amber-300">i</span>
      <p>
        <span class="font-semibold text-amber-200">Preview mode.</span>
        Authentication and saved dashboard data are not connected.
      </p>
    </div>

    <section aria-label="Portfolio summary" class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <article
        v-for="item in overview"
        :key="item.label"
        class="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition-colors hover:border-slate-700"
      >
        <div class="flex items-start justify-between gap-3">
          <div>
            <p class="text-sm font-medium text-slate-400">{{ item.label }}</p>
            <p class="mt-3 text-3xl font-bold tracking-tight text-white">
              {{ item.value }}
            </p>
          </div>
          <span
            aria-hidden="true"
            :class="['flex h-10 min-w-10 items-center justify-center rounded-xl px-2 text-sm font-semibold', item.accent]"
          >
            {{ item.icon }}
          </span>
        </div>
        <p class="mt-3 text-sm text-slate-500">{{ item.detail }}</p>
      </article>
    </section>

    <section aria-labelledby="sections-heading" class="mt-10">
      <div class="mb-4">
        <h2 id="sections-heading" class="text-lg font-semibold text-white">
          Portfolio sections
        </h2>
        <p class="mt-1 text-sm text-slate-400">
          Jump to the public pages that make up your portfolio.
        </p>
      </div>
      <div class="grid gap-4 lg:grid-cols-3">
        <article
          v-for="section in sections"
          :key="section.title"
          class="rounded-2xl border border-slate-800 bg-slate-900/40 p-5"
        >
          <h3 class="font-semibold text-white">{{ section.title }}</h3>
          <p class="mt-1 text-sm text-slate-400">{{ section.description }}</p>
          <NuxtLink
            :to="section.to"
            class="mt-5 inline-flex items-center text-sm font-semibold text-blue-300 transition hover:text-blue-200"
          >
            {{ section.action }} <span aria-hidden="true" class="ml-2">→</span>
          </NuxtLink>
        </article>
      </div>
    </section>
  </div>
</template>
