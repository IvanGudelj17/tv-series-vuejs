<script setup lang="ts">
import type { Show } from '../types/showTypes.ts';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { fetchShowById } from '../services/tvmaze.ts';
import { addInFavorites } from '../store/favorites.ts';

const show = ref<Show | null>(null);
const error = ref<string | null>(null);
const loading = ref(true);
const route = useRoute();
onMounted(async()=>{   
    try{
        const id =Number(route.params.id)
        show.value= await fetchShowById(id);
    }catch (err: any) {
        console.error('Failed to fetch show details:', err);
        error.value = 'Failed to fetch show details';
    }finally{
        loading.value = false;
}});

</script>

<template>
  <v-container>
    <div v-if="loading">Loading...</div>
    <div v-else-if="error">{{ error }}</div>
    <div v-else-if="show">
      <v-row>
        <v-col cols="12" md="4">
          <v-img :src="show.image?.original" height="400"></v-img>
        </v-col>
        <v-col cols="12" md="8">
          <h1>{{ show.name }}</h1>
          <p><strong>Genres:</strong> {{ show.genres.join(', ') }}</p>
          <p><strong>Rating:</strong> {{ show.rating?.average ?? 'N/A' }}</p>
          <div v-html="show.summary"></div>

          <v-btn color="primary" class="mt-4" @click="addInFavorites(show, 'show')">Add to Favorites</v-btn>
          <v-btn color="secondary" class="mt-4" :to="`/show/${show.id}/cast`">View Cast</v-btn>
        </v-col>
      </v-row>
    </div>
  </v-container>
</template>
