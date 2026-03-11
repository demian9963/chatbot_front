import { create } from 'zustand'

const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('aurelia_user') || 'null'),
  token: localStorage.getItem('aurelia_token') || null,
  isAuthenticated: !!localStorage.getItem('aurelia_token'),

  login: (userData, token) => {
    localStorage.setItem('aurelia_token', token)
    localStorage.setItem('aurelia_user', JSON.stringify(userData))
    set({ user: userData, token, isAuthenticated: true })
  },

  logout: () => {
    localStorage.removeItem('aurelia_token')
    localStorage.removeItem('aurelia_user')
    set({ user: null, token: null, isAuthenticated: false })
  },

  updateUser: (userData) => {
    localStorage.setItem('aurelia_user', JSON.stringify(userData))
    set({ user: userData })
  }
}))

export default useAuthStore
