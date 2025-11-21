<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'

import { useAuthStore } from './store/auth';

const auth = useAuthStore();
</script>

<template>
  <header class="bg-primary p-3">
    <div class="">
      <nav class="container mx-auto d-flex justify-content-between">
        <div class="d-flex gap-3 align-items-center">
          <!-- <RouterLink to="/" class=" text-decoration-none text-white">Home</RouterLink> -->
          <RouterLink to="/dashboard" v-if="auth.isLoggined == true" class=" text-decoration-none text-white">Dashboard
          </RouterLink>
        </div>


        <div class="d-flex gap-3" v-if="auth.isLoggined == false">
          <RouterLink to="/" class=" text-decoration-none text-white">Login</RouterLink>
          <RouterLink to="/register" class="text-decoration-none text-white">Register</RouterLink>
        </div>

        <div class="" v-else>
          <button @click="auth.logout" class="btn btn-primary">
            Logout
          </button>
        </div>
      </nav>
    </div>
  </header>

  <main class="mx-auto container min-vh-100 p-3">
    <div class="mb-6">
      <RouterView />
    </div>
  </main>
</template>
