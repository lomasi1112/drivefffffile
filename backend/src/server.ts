import root from './app.js'
import { env } from './config/env.js'

root.listen(env.APP_PORT, () => {
  console.log(`Backend running on http://localhost:${env.APP_PORT}`)
})
