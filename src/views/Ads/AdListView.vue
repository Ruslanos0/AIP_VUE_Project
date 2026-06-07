<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" sm="8" lg="6">
        <h1 class="text-secondary mb-3 mt-3">My ads</h1>
        <v-card
          v-for="ad in myAds"
          :key="ad.id"
          class="mb-3"
          elevation="4"
        >
          <v-row no-gutters>
            <v-col cols="4">
              <v-img :src="ad.src" height="175px" cover></v-img>
            </v-col>
            <v-col cols="8">
              <v-card-title>
                <h2 class="text-subtitle-1 text-primary">{{ ad.title }}</h2>
              </v-card-title>
              <v-card-text>
                <p style="height: 85px; overflow: hidden; text-overflow: ellipsis;">
                  {{ ad.desc }}
                </p>
              </v-card-text>
              <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn color="primary" variant="text" :to="'/ad/' + ad.id">Open</v-btn>
              </v-card-actions>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  data () {
    return {
      myAds: [
        {
          title: 'First',
          desc: 'First Desc — отличный товар в хорошем состоянии, почти не использовался.',
          promo: true,
          src: 'https://cdn.vuetifyjs.com/images/carousel/squirrel.jpg',
          id: '1'
        }
      ]
    }
  }
}
</script>
