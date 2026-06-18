import axios from 'axios'
import { API_BASE } from '../utils/constants.js'

const client = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

client.interceptors.response.use(
  res => res.data,
  err => {
    const msg = err.response?.data?.detail || err.message || 'Something went wrong'
    return Promise.reject(new Error(msg))
  }
)

export const sentimentAPI = {
  analyze: (text) => client.post('/api/v1/sentiment/analyze', { text }),
  wordScores: (text) => client.post('/api/v1/sentiment/words', { text }),
}

export const progressAPI = {
  save: (sessionId, chapterId, score) =>
    client.post('/api/v1/progress/save', { session_id: sessionId, chapter_id: chapterId, score }),
  load: (sessionId) =>
    client.get(`/api/v1/progress/${sessionId}`),
}

export default client
