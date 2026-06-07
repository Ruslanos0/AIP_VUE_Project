<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-card class="mt-5" v-if="ad">
          <v-img
            height="400px"
            :src="ad.src"
            cover
          ></v-img>
          <v-card-text>
            <h1 class="text-primary mb-3">{{ ad.title }}</h1>
            <p>{{ ad.desc }}</p>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="warning">Edit</v-btn>
            <v-btn color="success">Buy</v-btn>
          </v-card-actions>
        </v-card>

        <v-alert v-else type="warning" variant="tonal" class="mt-5">
          Объявление не найдено.
        </v-alert>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  props: ['id'],
  data () {
    return {
      ad: {
        title: 'First',
        desc: 'First Desc — отличный товар в хорошем состоянии, почти не использовался.',
        promo: true,
        src: 'https://cdn.vuetifyjs.com/images/carousel/squirrel.jpg',
        id: '1'
      }
    }
  }
}
</script>
