class Order {
  constructor (name, phone, adId, done = false, id = null) {
    this.name = name
    this.phone = phone
    this.adId = adId
    this.done = done
    this.id = id
  }
}

export default {
  state: {
    orders: []
  },
  mutations: {
    createOrder (state, payload) {
      state.orders.push(payload)
    },
    markOrderDone (state, payload) {
      const order = state.orders.find(o => o.id === payload)
      if (order) {
        order.done = true
      }
    }
  },
  actions: {
    async createOrder ({ commit }, { name, phone, adId, ownerId }) {
      commit('clearError')
      commit('setLoading', true)

      await new Promise(resolve => setTimeout(resolve, 1500))

      const order = new Order(name, phone, adId)
      order.id = Math.random().toString(36).substr(2, 9)
      
      commit('createOrder', order)
      commit('setLoading', false)
    },
    async fetchOrders ({ commit }) {
      commit('clearError')
      commit('setLoading', true)

      await new Promise(resolve => setTimeout(resolve, 1000))

      commit('setLoading', false)
    },
    async markOrderDone ({ commit }, payload) {
      commit('clearError')
      commit('setLoading', true)

      await new Promise(resolve => setTimeout(resolve, 1000))

      commit('markOrderDone', payload)
      commit('setLoading', false)
    }
  },
  getters: {
    doneOrders (state) {
      return state.orders.filter(o => o.done)
    },
    undoneOrders (state) {
      return state.orders.filter(o => !o.done)
    },
    orders (state, getters) {
      return getters.undoneOrders.concat(getters.doneOrders)
    }
  }
}
