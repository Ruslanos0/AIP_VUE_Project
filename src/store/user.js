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
      commit('clearError')
      commit('setLoading', true)

      let isRequestOk = true
      await new Promise(resolve => setTimeout(resolve, 2000))

      if (isRequestOk) {
        commit('setUser', new User(Date.now().toString(), email, password))
        commit('setLoading', false)
      } else {
        commit('setLoading', false)
        commit('setError', 'Ошибка регистрации')
        throw new Error('Ошибка регистрации')
      }
    },
    async loginUser ({ commit }, { email, password }) {
      commit('clearError')
      commit('setLoading', true)

      let isRequestOk = true
      await new Promise(resolve => setTimeout(resolve, 2000))

      if (isRequestOk) {
        commit('setUser', new User(Date.now().toString(), email, password))
        commit('setLoading', false)
      } else {
        commit('setLoading', false)
        commit('setError', 'Ошибка логина или пароля')
        throw new Error('Ошибка логина или пароля')
      }
    },
    logoutUser ({ commit }) {
      commit('setUser', null)
    }
  },
  getters: {
    user (state) {
      return state.user
    },
    isUserLoggedIn (state) {
      return state.user !== null
    }
  }
}
