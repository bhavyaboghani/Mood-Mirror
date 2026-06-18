export const config = {
  apiUrl:    import.meta.env.VITE_API_URL    || 'http://localhost:8000',
  appName:   import.meta.env.VITE_APP_NAME   || 'The Mood Mirror',
  isProd:    import.meta.env.PROD             || false,
}
