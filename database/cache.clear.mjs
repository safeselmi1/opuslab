import * as dotenv from "dotenv"
import Redis from "ioredis"
import * as path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const envFilePathURL = path.join(__dirname, ".env")
dotenv.config({ path: envFilePathURL })

const clearCache = async () => {
  // eslint-disable-next-line no-undef
  const isDevEnv = process.env.ENV === "development"

  // eslint-disable-next-line no-undef
  const redisProdHost = process.env.REDIS_HOST

  const redis = new Redis({
    host: isDevEnv ? "localhost" : redisProdHost,
    // eslint-disable-next-line no-undef
    port: process.env.REDIS_PORT,
  })

  console.log("🌱 clearing the redis cache 🥷")
  await redis.flushall()

  console.log("🌱 cache cleared 🥷")
  redis.quit()
}

clearCache()
