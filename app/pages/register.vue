<script setup lang="ts">
const name = ref("");
const email = ref("");
const password = ref("");
const confirmPassword = ref("");
const showPassword = ref(false);
const notice = ref("");
const errorMessage = ref("");

function submitRegistration() {
  notice.value = "";
  errorMessage.value = "";

  if (password.value !== confirmPassword.value) {
    errorMessage.value = "Your passwords don’t match. Please check and try again.";
    return;
  }

  notice.value =
    "Account creation is not connected yet. This registration form is a UI preview.";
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
      class="pointer-events-none absolute -bottom-48 -right-32 -z-10 h-[32rem] w-[32rem] rounded-full bg-cyan-600/10 blur-3xl"
    ></div>

    <div class="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70 shadow-2xl shadow-black/30 md:grid-cols-2">
      <section class="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-cyan-600/15 via-slate-900 to-blue-600/20 p-10 md:flex lg:p-12">
        <NuxtLink to="/" class="text-xl font-bold tracking-tight text-white">
          Pheakdey<span class="text-blue-400">.</span>
        </NuxtLink>
        <div class="relative z-10 max-w-sm">
          <p class="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
            Get started
          </p>
          <h1 class="mt-4 text-4xl font-bold leading-tight text-white">
            Make room for what’s next.
          </h1>
          <p class="mt-4 leading-relaxed text-slate-300">
            Create a workspace preview and explore the portfolio dashboard.
          </p>
        </div>
        <p class="text-xs text-slate-500">Portfolio workspace · Preview</p>
        <div
          aria-hidden="true"
          class="absolute -bottom-24 -right-24 h-72 w-72 rounded-full border border-cyan-300/15"
        ></div>
        <div
          aria-hidden="true"
          class="absolute -bottom-16 -right-16 h-56 w-56 rounded-full border border-blue-300/15"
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
            Create account
          </h2>
          <p class="mt-2 text-sm leading-relaxed text-slate-400">
            Set up your details to get started.
          </p>
        </div>

        <form class="mt-7 space-y-4" @submit.prevent="submitRegistration">
          <div>
            <label for="register-name" class="mb-2 block text-sm font-medium text-slate-300">
              Full name
            </label>
            <input
              id="register-name"
              v-model.trim="name"
              autocomplete="name"
              required
              type="text"
              placeholder="Your name"
              class="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div>
            <label for="register-email" class="mb-2 block text-sm font-medium text-slate-300">
              Email address
            </label>
            <input
              id="register-email"
              v-model.trim="email"
              autocomplete="email"
              required
              type="email"
              placeholder="you@example.com"
              class="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div>
            <label for="register-password" class="mb-2 block text-sm font-medium text-slate-300">
              Password
            </label>
            <div class="relative">
              <input
                id="register-password"
                v-model="password"
                autocomplete="new-password"
                minlength="8"
                required
                :type="showPassword ? 'text' : 'password'"
                placeholder="At least 8 characters"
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

          <div>
            <label for="register-confirm-password" class="mb-2 block text-sm font-medium text-slate-300">
              Confirm password
            </label>
            <input
              id="register-confirm-password"
              v-model="confirmPassword"
              autocomplete="new-password"
              minlength="8"
              required
              :type="showPassword ? 'text' : 'password'"
              placeholder="Enter your password again"
              class="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <p v-if="errorMessage" role="alert" class="text-sm text-rose-300">
            {{ errorMessage }}
          </p>
          <button
            type="submit"
            class="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:from-blue-500 hover:to-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          >
            Create account
          </button>
          <p v-if="notice" role="status" class="rounded-xl border border-amber-400/20 bg-amber-400/5 p-3 text-sm leading-relaxed text-amber-200">
            {{ notice }}
          </p>
        </form>

        <p class="mt-6 text-center text-sm text-slate-400">
          Already have an account?
          <NuxtLink to="/login" class="font-semibold text-blue-300 transition hover:text-blue-200">
            Sign in
          </NuxtLink>
        </p>
        <NuxtLink
          to="/"
          class="mt-5 inline-flex w-full justify-center text-sm text-slate-500 transition hover:text-slate-300"
        >
          <span aria-hidden="true" class="mr-2">←</span> Back to portfolio
        </NuxtLink>
      </section>
    </div>
  </main>
</template>
