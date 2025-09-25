<script setup lang="ts">
import { ref, onMounted, onUpdated, computed } from 'vue';
import { fetchShows } from '../services/tvmaze.ts';
import type { Show } from '../types/showTypes.ts';
//state
const loading = ref(true);
const error = ref<string | null>(null)
const shows = ref<Show[]>([]);
const selectedGenres = ref<string[]>([]);

//infitine - scroll 
const currentPage = ref(0);
const loadingMore = ref(false);
const hasMorePages = ref(true);
const loadMoreTrigger = ref<HTMLElement | null>(null)

onMounted(async ()=> {
  shows.value = await fetchShows(currentPage.value);
  const observer = new IntersectionObserver(async(entries)=>
{
  const entry = entries[0];
  if(entry.isIntersecting && !loadingMore.value && hasMorePages.value){
    currentPage.value++;
    loadingMore.value = true;
    const newShows = await fetchShows(currentPage.value);
    if(newShows.length > 0){shows.value.push(...newShows);}
    else{hasMorePages.value = false;}
    loadingMore.value = false;
  }
},
 { root: null, rootMargin: '1000px 0px', threshold: 0 });
 if(loadMoreTrigger.value){observer.observe(loadMoreTrigger.value);}
});

const filteredShows = computed(() => {
    if (selectedGenres.value.length === 0) {
        return shows.value;
    } else {
        return shows.value.filter(show =>
            selectedGenres.value.every(genre => show.genres.includes(genre))
        );
    }
  });
</script>

<template>
  <!-- Filter Section -->
  <v-sheet
    class="pa-4 mb-6"
    elevation="2"
    rounded="lg"
  >
    <h2 class="text-h6 font-weight-medium mb-3">Search series by genres</h2>
    <v-select
      v-model="selectedGenres"
      :items="['Drama', 'Comedy', 'Thriller', 'Action', 'Romance', 'Sci-Fi', 'Fantasy', 'Horror']"
      label="Select genres"
      prepend-inner-icon="mdi-movie-filter"
      multiple
      chips
      clearable
      variant="outlined"
      density="comfortable"
    />
    <v-btn
      color="primary"
      variant="tonal"
      class="mt-3"
      @click="selectedGenres=[]"
    >
      Clear Filters
    </v-btn>
  </v-sheet>

  <!-- Shows grid -->
  <v-container>
    <v-row>
      <v-col
        v-for="seria in filteredShows"
        :key="seria.id"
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
            :src="seria.image?.medium || 'https://via.placeholder.com/210x295?text=No+Image'"
            height="280"
            cover
            class="rounded-t-xl"
          />

          <v-card-title class="text-h6 font-weight-medium">
            {{ seria.name }}
          </v-card-title>

          <v-card-subtitle class="mb-2">
            <v-chip
              v-for="genre in seria.genres"
              :key="genre"
              size="small"
              color="primary"
              variant="tonal"
              class="ma-1"
            >
              {{ genre }}
            </v-chip>
          </v-card-subtitle>

          <v-card-actions>
            <v-btn
              color="primary"
              variant="flat"
              block
              :to="`/show/${seria.id}`"
            >
              Details
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <!-- Loader for infinite scroll -->
    <div
      ref="loadMoreTrigger"
      class="d-flex justify-center pa-6"
    >
      <v-progress-circular
        v-if="loadingMore"
        indeterminate
        color="primary"
        size="36"
      />
    </div>
  </v-container>
</template>
