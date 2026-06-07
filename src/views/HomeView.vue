<template>
  <div>
    <v-container fluid>
      <v-row>
        <v-col cols="12">
          <v-carousel height="400" cycle hide-delimiter-background show-arrows="hover">
            <v-carousel-item
              v-for="ad in promoAds"
              :key="ad.id"
              :src="ad.src"
              cover
            >
              <div class="ad-link">
                <v-btn color="error" :to="'/ad/' + ad.id">
                  {{ ad.title }}
                </v-btn>
              </div>
            </v-carousel-item>
          </v-carousel>
        </v-col>
      </v-row>
    </v-container>

    <v-container>
      <v-row>
        <v-col
          v-for="ad in ads"
          :key="ad.id"
          cols="12"
          sm="6"
          md="4"
        >
          <v-card elevation="4">
            <v-img :src="ad.src" height="200px" cover></v-img>
            <v-card-title>
              <h3 class="text-h6">{{ ad.title }}</h3>
            </v-card-title>
            <v-card-subtitle>{{ ad.desc }}</v-card-subtitle>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn variant="text" color="primary" :to="'/ad/' + ad.id">Open</v-btn>
              <v-btn variant="elevated" color="success">Buy</v-btn>
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
export default {
  data () {
    return {
      ads: [
        {
          title: 'First',
          desc: 'First Desc — отличный товар в хорошем состоянии, почти не использовался.',
          promo: true,
          src: 'https://cdn.vuetifyjs.com/images/carousel/squirrel.jpg',
          id: '1'
        },
        {
          title: 'Second',
          desc: 'Second Desc — продаётся по разумной цене, торг уместен.',
          promo: true,
          src: 'https://cdn.vuetifyjs.com/images/carousel/sky.jpg',
          id: '2'
        },
        {
          title: 'Third',
          desc: 'Third Desc — срочная продажа, отдам в хорошие руки.',
          promo: false,
          src: 'https://cdn.vuetifyjs.com/images/carousel/bird.jpg',
          id: '3'
        },
        {
          title: 'Fourth',
          desc: 'Fourth Desc — новый товар, в упаковке, гарантия производителя.',
          promo: true,
          src: 'https://cdn.vuetifyjs.com/images/carousel/planet.jpg',
          id: '4'
        }
      ]
    }
  },
  computed: {
    promoAds () {
      return this.ads.filter(ad => ad.promo)
    }
  }
}
</script>

<style scoped>
.ad-link {
  position: absolute;
  bottom: 50px;
  left: 50%;
  background: rgba(0, 0, 0, 0.5);
  transform: translate(-50%, 0);
  padding: 5px 15px;
  border-top-right-radius: 5px;
  border-top-left-radius: 5px;
}
</style>
