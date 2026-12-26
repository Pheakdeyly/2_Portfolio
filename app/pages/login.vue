<script setup lang="ts">
const email = ref("");
const password = ref("");
const showPassword = ref(false);
const notice = ref("");

function submitLogin() {
  notice.value =
    "Authentication is not connected yet. This sign-in form is a UI preview.";
}
</script>

<template>
  <main
    class="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-10 text-slate-100 sm:px-6"
  >
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -left-40 -top-40 -z-10 h-96 w-96 rounded-full bg-blue-600/15 blur-3xl"
    ></div>
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -bottom-48 -right-32 -z-10 h-[32rem] w-[32rem] rounded-full bg-indigo-600/10 blur-3xl"
    ></div>

    <div class="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70 shadow-2xl shadow-black/30 md:grid-cols-2">
      <section class="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-600/20 via-slate-900 to-indigo-600/20 p-10 md:flex lg:p-12">
        <NuxtLink to="/" class="text-xl font-bold tracking-tight text-white">
          Pheakdey<span class="text-blue-400">.</span>
        </NuxtLink>
        <div class="relative z-10 max-w-sm">
          <p class="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
            Welcome back
          </p>
          <h1 class="mt-4 text-4xl font-bold leading-tight text-white">
            Your work, all in one place.
          </h1>
          <p class="mt-4 leading-relaxed text-slate-300">
            Sign-in screens and a personal dashboard preview for the portfolio.
          </p>
        </div>
        <p class="text-xs text-slate-500">Portfolio workspace · Preview</p>
        <div
          aria-hidden="true"
          class="absolute -bottom-24 -right-24 h-72 w-72 rounded-full border border-blue-400/15"
        ></div>
        <div
          aria-hidden="true"
          class="absolute -bottom-16 -right-16 h-56 w-56 rounded-full border border-indigo-300/15"
        ></div>
      </section>

      <section class="p-6 sm:p-10 lg:p-12">
        <div class="mb-8 md:hidden">
          <NuxtLink to="/" class="text-xl font-bold tracking-tight text-white">
            Pheakdey<span class="text-blue-400">.</span>
          </NuxtLink>
        </div>
        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.18em] text-blue-400">
            Account
          </p>
          <h2 class="mt-2 text-3xl font-bold tracking-tight text-white">
            Sign in
          </h2>
          <p class="mt-2 text-sm leading-relaxed text-slate-400">
            Enter your details to continue to your workspace.
          </p>
        </div>

        <form class="mt-8 space-y-5" @submit.prevent="submitLogin">
          <div>
            <label for="login-email" class="mb-2 block text-sm font-medium text-slate-300">
              Email address
            </label>
            <input
              id="login-email"
              v-model.trim="email"
              autocomplete="email"
              required
              type="email"
              placeholder="you@example.com"
              class="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div>
            <div class="mb-2 flex items-center justify-between gap-3">
              <label for="login-password" class="text-sm font-medium text-slate-300">
                Password
              </label>
              <span class="text-xs text-slate-500">UI preview</span>
            </div>
            <div class="relative">
              <input
                id="login-password"
                v-model="password"
                autocomplete="current-password"
                required
                :type="showPassword ? 'text' : 'password'"
                placeholder="Enter your password"
                class="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-3 pr-16 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
              <button
                type="button"
                class="absolute inset-y-0 right-3 text-xs font-medium text-slate-400 transition hover:text-white"
                :aria-label="showPassword ? 'Hide password' : 'Show password'"
                @click="showPassword = !showPassword"
              >
                {{ showPassword ? "Hide" : "Show" }}
              </button>
            </div>
          </div>

          <button
            type="submit"
            class="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:from-blue-500 hover:to-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          >
            Sign in
          </button>
          <p v-if="notice" role="status" class="rounded-xl border border-amber-400/20 bg-amber-400/5 p-3 text-sm leading-relaxed text-amber-200">
            {{ notice }}
          </p>
        </form>

        <p class="mt-7 text-center text-sm text-slate-400">
          Don’t have an account?
          <NuxtLink to="/register" class="font-semibold text-blue-300 transition hover:text-blue-200">
            Create one
          </NuxtLink>
        </p>
        <NuxtLink
          to="/"
          class="mt-6 inline-flex w-full justify-center text-sm text-slate-500 transition hover:text-slate-300"
        >
          <span aria-hidden="true" class="mr-2">←</span> Back to portfolio
        </NuxtLink>
        <NuxtLink
          to="/dashboard"
          class="mt-3 inline-flex w-full justify-center text-sm text-blue-300 transition hover:text-blue-200"
        >
          Explore dashboard preview <span aria-hidden="true" class="ml-2">→</span>
        </NuxtLink>
      </section>
    </div>
  </main>
</template>
