import api from './api'

export const authService = {
  async signup({ name, email, password }) {
    const { data } = await api.post('/auth/signup', { name, email, password })
    return data
  },

  async login({ email, password }) {
    const { data } = await api.post('/auth/login', { email, password })
    return data // expects { token, user } or { token }
  },
}
