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
            <edit-ad-modal :ad="ad" v-if="isOwner"></edit-ad-modal>
            <app-buy-modal :ad="ad"></app-buy-modal>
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
import EditAdModal from './EditAdModal.vue'
import BuyModal from './BuyModal.vue'

export default {
  props: ['id'],
  components: {
    'edit-ad-modal': EditAdModal,
    'app-buy-modal': BuyModal
  },
  computed: {
    ad () {
      return this.$store.getters.adById(this.id)
    },
    isOwner () {
      const user = this.$store.getters.user
      return user && this.ad && this.ad.userId === user.id
    }
  }
}
</script>
