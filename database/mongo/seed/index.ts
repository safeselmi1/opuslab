import * as dotenv from "dotenv"
import mongoose from "mongoose"
import * as path from "path"

import { seedChallenges } from "./challenges"
import { seedEnrolledPaths } from "./enrolled-paths"
import { seedInstructorAffects } from "./instructor-affects"
import { seedUsers } from "./users"

const envFilePathURL = path.join(__dirname, "../../../.env")
dotenv.config({ path: envFilePathURL })

async function seed() {
  try {
    const devConnectionString = `mongodb://${process.env.MONGODB_USER}:${process.env.MONGODB_PASS}@localhost:${process.env.MONGODB_PORT}`

    await mongoose.connect(
      process.env.ENV === "production"
        ? String(process.env.MONGODB_URL)
        : devConnectionString,
    )

    console.log("🌱 Started seeding content database")

    await seedUsers()
    await seedChallenges()
    await seedInstructorAffects()
    await seedEnrolledPaths()

    console.log("🌱 seeding content database done")
  } catch (error) {
    console.log("An error has occurred:")
    console.log(error.message)
  } finally {
    await mongoose.disconnect()
  }
}

seed()
