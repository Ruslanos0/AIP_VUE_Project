export default {
  state: {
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
  },
  mutations: {
    createAd (state, payload) {
      state.ads.push(payload)
    },
    updateAd (state, { title, desc, id }) {
      const ad = state.ads.find(a => a.id === id)
      if (ad) {
        ad.title = title
        ad.desc = desc
      }
    }
  },
  actions: {
    async createAd ({ commit, getters }, payload) {
      commit('clearError')
      commit('setLoading', true)

      await new Promise(resolve => setTimeout(resolve, 2000))

      payload.id = Math.random().toString(36).substr(2, 9)
      payload.userId = getters.user != null ? getters.user.id : '1'
      
      commit('createAd', payload)
      commit('setLoading', false)
    },
    async updateAd ({ commit }, { title, desc, id }) {
      commit('clearError')
      commit('setLoading', true)

      await new Promise(resolve => setTimeout(resolve, 1000))

      commit('updateAd', { title, desc, id })
      commit('setLoading', false)
    }
  },
  getters: {
    ads (state) {
      return state.ads
    },
    promoAds (state) {
      return state.ads.filter(ad => ad.promo)
    },
    myAds (state, getters) {
      if (!getters.user) return []
      return state.ads.filter(ad => ad.userId === getters.user.id)
    },
    adById (state) {
      return id => state.ads.find(ad => ad.id == id)
    }
  }
}
