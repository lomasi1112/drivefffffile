import express from 'express'
import { app } from './app.js'
import { env } from './config/env.js'

const root = express()
root.use('/api', app) // handles /api/auth, /api/files, etc.
root.use(app) // keeps /api/v1/uploads working

root.listen(env.APP_PORT, () => {
  console.log(`Backend running on http://localhost:${env.APP_PORT}`)
})
