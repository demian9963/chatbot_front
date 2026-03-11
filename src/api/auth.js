import api from './axios'

// ---------- MOCK: Simulated auth until backend implements JWT ----------
const MOCK_USER = {
  id: 1,
  email: 'admin@aurelia.com',
  nombre: 'Administrador',
  empresa_id: 1,
  empresa_nombre: 'Sublimados Aurelia'
}

const MOCK_TOKEN = 'mock-jwt-token-aurelia-2026'

export async function loginRequest(email, password) {
  // TODO: Replace with real API call when backend implements auth
  // return api.post('/auth/login', { email, password })

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email === 'admin@aurelia.com' && password === 'admin123') {
        resolve({
          data: {
            access_token: MOCK_TOKEN,
            token_type: 'bearer',
            user: MOCK_USER
          }
        })
      } else {
        reject({ response: { data: { detail: 'Credenciales inválidas' } } })
      }
    }, 800)
  })
}

export async function getMeRequest() {
  // TODO: Replace with real API call
  // return api.get('/auth/me')

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data: MOCK_USER })
    }, 300)
  })
}
