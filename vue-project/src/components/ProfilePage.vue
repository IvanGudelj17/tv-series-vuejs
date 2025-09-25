<script setup lang="ts">
import { favoriteShows, favoriteCasts, removeFromFavorites } from '../store/favorites'
import { reactive, ref } from 'vue';
const editDialog = ref(false);


const profilData = reactive({
    name: 'Avatar-1',
    age: 0,
    gender: 'Not Specified',
    bio: 'This is my bio'
})
</script>

<template>
  <v-container class="pa-6">
      <!-- Hero/Profile Section -->
  <v-sheet
    class="d-flex align-center justify-space-between pa-6 mb-8"
    elevation="2"
    rounded="xl"
  >
    <!-- Avatar + Info -->
    <div class="d-flex align-center">
      <v-avatar size="80" class="mr-4">
        <v-img src="https://i.pravatar.cc/150?img=12" alt="User avatar" />
      </v-avatar>
      <div>
        <h1 class="text-h5 font-weight-bold mb-1">
          {{ profilData.name }}
          <span class="font-weight-light">{{ profilData.age }}</span>
        </h1>
        <p class="text-body-2 text-grey-darken-1">
          {{ profilData.bio }} - <strong>{{ profilData.gender }}</strong>
        </p>
      </div>
    </div>

    <!-- Edit button desno -->
    <v-btn
      color="primary"
      variant="outlined"
      class="ml-4"
      @click="editDialog = true"
    >
      Edit Profile
    </v-btn>
  </v-sheet>
    <!--Edit profile dialog-->
    <v-dialog v-model="editDialog" max-width="500">
      <v-card>
        <v-card-title class="text-h6 font-weight-medium">Edit Profile</v-card-title>
        <v-card-text>
          <v-form>
            <v-text-field v-model="profilData.name" label="Name" required></v-text-field>
            <v-text-field v-model="profilData.age" label="Age" type="number" required></v-text-field>
            <v-select
              v-model="profilData.gender"
              :items="['Male', 'Female']"
            />
            <v-textarea
              v-model="profilData.bio"
              label="Bio"
              rows="3"
              outlined
            />
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-btn color="primary" @click="editDialog = false">Save</v-btn>
          <v-btn text @click="editDialog = false">Cancel</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Favorite Shows -->
    <v-sheet class="pa-4 mb-8" elevation="1" rounded="lg">
      <h2 class="text-h6 font-weight-medium mb-4">🎬 Favorite Shows</h2>

      <v-alert
        v-if="favoriteShows.length === 0"
        type="info"
        variant="tonal"
        class="mb-4"
      >
        No favorite shows yet. Start exploring and add some!
      </v-alert>

      <v-row v-else>
        <v-col
          v-for="show in favoriteShows"
          :key="show.id"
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
              :src="show.image?.medium || 'https://via.placeholder.com/210x295?text=No+Image'"
              height="240"
              cover
              class="rounded-t-xl"
            />
            <v-card-title class="text-h6">{{ show.name }}</v-card-title>
            <v-card-subtitle>
              <v-chip
                v-for="genre in show.genres"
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
                color="red"
                variant="tonal"
                block
                @click="removeFromFavorites(show,'show')"
              >
                Remove
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>
    </v-sheet>

    <!-- Favorite Casts -->
    <v-sheet class="pa-4" elevation="1" rounded="lg">
      <h2 class="text-h6 font-weight-medium mb-4">⭐ Favorite Casts</h2>

      <v-alert
        v-if="favoriteCasts.length === 0"
        type="info"
        variant="tonal"
        class="mb-4"
      >
        No favorite actors yet. Add some from your favorite shows!
      </v-alert>

      <v-row v-else>
        <v-col
          v-for="cast in favoriteCasts"
          :key="cast.id"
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
            <v-card-title class="text-h6">{{ cast.person.name }}</v-card-title>
            <v-card-subtitle class="mb-2">
              as {{ cast.character.name }}
            </v-card-subtitle>
            <v-card-actions>
              <v-btn
                color="red"
                variant="tonal"
                block
                @click="removeFromFavorites(cast,'cast')"
              >
                Remove
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>
    </v-sheet>
  </v-container>
</template>
