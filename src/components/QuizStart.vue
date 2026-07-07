<script setup>
import { BookOpen, Timer, Trophy, ArrowRight } from 'lucide-vue-next';
</script>

<template>
  <section
    class="min-h-screen bg-blue-400 flex items-center justify-center px-6 py-10"
  >
    <div class="max-w-6xl w-full">
      <div class="grid md:grid-cols-3 gap-8">
        <div
          class="bg-white p-8 shadow-xl hover:-translate-y-2 hover:shadow-2xl transition duration-300"
        >
          <div
            class="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center mb-6"
          >
            <BookOpen class="w-8 h-8 text-blue-600" />
          </div>
          <h2 class="text-2xl font-bold text-gray-800">
            20 Questions
          </h2>
          <p class="text-gray-500 mt-3">
            Complete every question carefully to earn maximum points.
          </p>
        </div>
        <div
          class="bg-white p-8 shadow-xl hover:-translate-y-2 hover:shadow-2xl transition duration-300"
        >
          <div
            class="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center mb-6"
          >
            <Timer class="w-8 h-8 text-green-600" />
          </div>
          <h2 class="text-2xl font-bold text-gray-800">
            25 Minutes
          </h2>
          <p class="text-gray-500 mt-3">
            Race against the clock and finish before time runs out.
          </p>
        </div>
        <div
          class="bg-white p-8 shadow-xl hover:-translate-y-2 hover:shadow-2xl transition duration-300"
        >
          <div
            class="w-16 h-16 rounded-2xl bg-yellow-100 flex items-center justify-center mb-6"
          >
            <Trophy class="w-8 h-8 text-yellow-500" />
          </div>

          <h2 class="text-2xl font-bold text-gray-800">
            High Score
          </h2>
          <p class="text-gray-500 mt-3">
            Beat your personal best and climb to the top.
          </p>
        </div>
      </div>

      <div class="flex justify-center mt-14">
        <button
          class="flex items-center gap-3 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-8 py-4 shadow-xl transition"
        >
          Start Quiz
          <ArrowRight class="w-5 h-5" />
        </button>
      </div>

    </div>
  </section>
</template>