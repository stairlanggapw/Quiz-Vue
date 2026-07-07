<script setup>
import assets from './assets/assets.js';
import QuizStart from './components/QuizStart.vue';
</script>

<template>
  <section class="min-h-screen flex">
    <div class="w-1/2 bg-white relative flex flex-col items-center justify-center">

      <div class="absolute top-5 left-5">
        <img :src="assets.Logo" alt="Logo" class="w-30" />
      </div>

      <img :src="assets.Research" alt="Research" class="w-140" />

      <h3 class="text-xl font-bold text-center text-gray-800">Take a Quiz be more creative in your work</h3>

      <div class="flex gap-4 mt-8">
        <div class="w-3 h-3 bg-gray-300 rounded-full"></div>
        <div class="w-3 h-3 bg-blue-500 rounded-full"></div>
        <div class="w-3 h-3 bg-gray-300 rounded-full"></div>
      </div>

    </div>

    <div class="w-1/2 items-center justify-center">
      <QuizStart />
    </div>
  </section>
</template>

