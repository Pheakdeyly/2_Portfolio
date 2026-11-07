<script setup lang="ts">
import Footer from "~/components/portfolio/Footer.vue";
import Navbar from "~/components/portfolio/Navbar.vue";

const emailAddress = "lypheakdey42@gmail.com";
const form = reactive({
  name: "",
  email: "",
  message: "",
});

function sendEmail() {
  const subject = `Portfolio message from ${form.name}`;
  const body = [
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    "",
    form.message,
  ].join("\n");

  window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-slate-100">
    <Navbar />
    <main class="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <section
        aria-labelledby="contact-heading"
        class="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/60"
      >
        <div class="grid md:grid-cols-[0.9fr_1.1fr]">
          <div class="flex flex-col justify-between bg-slate-900 p-6 sm:p-10">
            <div>
              <p class="font-medium text-blue-400">CONTACT</p>
              <h1
                id="contact-heading"
                class="mt-3 text-4xl font-bold leading-tight sm:text-5xl"
              >
                Let’s talk about
                <span class="text-blue-500">your ideas.</span>
              </h1>
              <p class="mt-5 max-w-md leading-relaxed text-slate-400">
                Have a question, a project, or just want to say hello? I’m
                always happy to hear from you. Leave a note and I’ll get back
                to you as soon as I can.
              </p>
            </div>

            <div
              class="mt-10 rounded-2xl border border-slate-800 bg-slate-950/70 p-5"
            >
              <p class="text-sm font-medium text-slate-400">Prefer email?</p>
              <a
                :href="`mailto:${emailAddress}`"
                class="mt-2 inline-flex break-all font-semibold text-white transition hover:text-blue-400"
              >
                {{ emailAddress }}
                <span aria-hidden="true" class="ml-2">↗</span>
              </a>
              <p class="mt-3 text-sm text-slate-500">
                I usually reply within a couple of days.
              </p>
            </div>
          </div>

          <div class="p-6 sm:p-10">
            <div class="mb-7">
              <h2 class="text-2xl font-semibold">Send a message</h2>
              <p class="mt-2 text-sm leading-relaxed text-slate-400">
                Fill in the details below. Your email app will open with your
                message ready to send.
              </p>
            </div>

            <form class="space-y-5" @submit.prevent="sendEmail">
              <div>
                <label
                  for="contact-name"
                  class="mb-2 block text-sm font-medium text-slate-300"
                >
                  Your name
                </label>
                <input
                  id="contact-name"
                  v-model.trim="form.name"
                  autocomplete="name"
                  required
                  type="text"
                  placeholder="Jane Smith"
                  class="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label
                  for="contact-email"
                  class="mb-2 block text-sm font-medium text-slate-300"
                >
                  Your email
                </label>
                <input
                  id="contact-email"
                  v-model.trim="form.email"
                  autocomplete="email"
                  required
                  type="email"
                  placeholder="jane@example.com"
                  class="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label
                  for="contact-message"
                  class="mb-2 block text-sm font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  v-model.trim="form.message"
                  required
                  rows="5"
                  placeholder="Tell me a little about what you have in mind..."
                  class="w-full resize-y rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <button
                type="submit"
                class="inline-flex w-full items-center justify-center rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 sm:w-auto"
              >
                Open email app
                <span aria-hidden="true" class="ml-2">→</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
</template>
