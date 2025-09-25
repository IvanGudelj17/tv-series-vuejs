<script setup lang="ts">
import { ref, onMounted, onUpdated, computed } from 'vue';
import { useRoute } from 'vue-router';
import { fetchCastsFromShowById } from '../services/tvmaze.ts';
import type { Cast } from '../types/showTypes.ts';
import { addInFavorites } from '../store/favorites.ts';
const casts = ref<Cast[]>([]);
const error = ref<string | null>(null);
const loading = ref(true);
const selectedGenres = ref<string[]>([]);
const route = useRoute();
onMounted(async()=>{
  try {
    const castsId = Number(route.params.id);
    casts.value = await fetchCastsFromShowById(castsId);
  } catch (err: any) {
    console.error('Failed to fetch cast details:', err);
    error.value = 'Failed to fetch cast details';
  } finally {
    loading.value = false;
  }
});

const filteredCasts = computed(() => {
  if (selectedGenres.value.length === 0) {
    return casts.value;
  }
  return casts.value.filter(
    (cast) => cast.person.gender && selectedGenres.value.includes(cast.person.gender)
  );
});
</script>
<template>
  <v-container class="pa-6">
    <!-- Filter section -->
    <v-sheet
      class="d-flex align-center justify-space-between pa-4 mb-6"
      elevation="2"
      rounded="lg"
    >
      <div>
        <h2 class="text-h6 font-weight-medium mb-2">Filter by Gender</h2>
        <v-row dense>
          <v-col cols="auto">
            <v-checkbox
              label="Male"
              value="Male"
              v-model="selectedGenres"
              density="compact"
              hide-details
            />
          </v-col>
          <v-col cols="auto">
            <v-checkbox
              label="Female"
              value="Female"
              v-model="selectedGenres"
              density="compact"
              hide-details
            />
          </v-col>
        </v-row>
      </div>
      <div class="text-caption text-grey-darken-1">
        {{ filteredCasts.length }} Results
      </div>
    </v-sheet>

    <!-- Loading & Error states -->
    <div v-if="loading" class="d-flex justify-center pa-10">
      <v-progress-circular indeterminate color="primary" size="48" />
    </div>
    <v-alert v-else-if="error" type="error" variant="tonal" class="mb-6">
      {{ error }}
    </v-alert>

    <!-- Cast cards -->
    <v-row v-else>
      <v-col
        v-for="cast in filteredCasts"
        :key="cast.person.id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <v-card
          class="mx-auto my-4 transition-swing"
          max-width="320"
          elevation="3"
          rounded="xl"
        >
          <v-img
            :src="cast.person.image?.medium || 'https://via.placeholder.com/210x295?text=No+Image'"
            height="240"
            cover
            class="rounded-t-xl"
          />
          <v-card-title class="d-flex align-center justify-space-between">
            <span>{{ cast.person.name }}</span>
            <v-chip
              v-if="cast.person.gender"
              size="small"
              color="primary"
              variant="tonal"
            >
              {{ cast.person.gender }}
            </v-chip>
          </v-card-title>
          <v-card-subtitle class="mb-2">as {{ cast.character.name }}</v-card-subtitle>
          <v-card-actions>
            <v-btn
              color="primary"
              variant="flat"
              block
              @click="addInFavorites(cast, 'cast')"
            >
              Add to Favorites
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
