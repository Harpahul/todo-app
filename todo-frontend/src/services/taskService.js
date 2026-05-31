import api from './api'

export const taskService = {
  async getAll() {
    const { data } = await api.get('/tasks')
    return data
  },

  async create(task) {
    const { data } = await api.post('/tasks', task)
    return data
  },

  async update(id, updates) {
    const { data } = await api.put(`/tasks/${id}`, updates)
    return data
  },

  async remove(id) {
    const { data } = await api.delete(`/tasks/${id}`)
    return data
  },
}
