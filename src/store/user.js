class User {
  constructor (id, email, password) {
    this.id = id
    this.email = email
    this.password = password
  }
}

export default {
  state: {
    user: null
  },
  mutations: {
    setUser (state, payload) {
      state.user = payload
    }
  },
  actions: {
    async registerUser ({ commit }, { email, password }) {
      // Заглушка запроса (3 сек)
      let isRequestOk = true
      await new Promise(resolve => setTimeout(resolve, 2000))

      if (isRequestOk) {
        commit('setUser', new User(Date.now().toString(), email, password))
      } else {
        throw new Error('Ошибка регистрации')
      }
    }
  },
  getters: {
    user (state) {
      return state.user
    }
  }
}
