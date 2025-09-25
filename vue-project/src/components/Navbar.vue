<script setup lang="ts">
import { useRouter } from 'vue-router';
const router = useRouter();

function getMeBack() {
    if (router.currentRoute.value.path !== '/') {
        router.back();
    }
}
</script>
<template>
  <v-app-bar
    elevation="4"
    height="70"
    class="px-4"
    style="background: linear-gradient(90deg, #1e1e2f 0%, #2b2b40 100%);"
  >
    <v-container class="d-flex align-center justify-space-between">

      <!-- Left side: back + logo -->
      <div class="d-flex align-center">
        <v-btn
          icon
          variant="tonal"
          color="secondary"
          class="mr-3"
          @click="getMeBack"
        >back
        </v-btn>

        <v-icon size="32" color="secondary" class="mr-2">mdi-television</v-icon>
        <v-app-bar-title class="font-weight-bold text-h6 text-white">
          Series <span class="text-secondary">Explorer</span>
        </v-app-bar-title>
      </div>

      <!-- Right side nav -->
      <div class="d-flex align-center">
        <v-btn
          to="/"
          variant="tonal"
          color="secondary"
          rounded="pill"
          class="mx-2"
          prepend-icon="mdi-home"
        >
          Home
        </v-btn>
        <v-btn
          to="/profile"
          variant="tonal"
          color="secondary"
          rounded="pill"
          class="mx-2"
          prepend-icon="mdi-account"
        >
          Profile
        </v-btn>
      </div>
    </v-container>
  </v-app-bar>
</template>
