import * as bcrypt from "bcrypt"
import { Types } from "mongoose"

import { defaultAvatarURL } from "../../../src/utils/constants"
import { UserModel } from "../models/user"

export async function seedUsers() {
  const saltRounds = 10
  const salt = await bcrypt.genSalt(saltRounds)

  await UserModel.create([
    {
      _id: new Types.ObjectId("5b9f4f6c9f5c9f6c9f5c9f5c"),
      avatarURL: defaultAvatarURL,
      email: "admin@platform.com",
      fullName: "admin platform",
      isConfirmed: true,
      password: await bcrypt.hash("Platform_password2022", salt),
      preferredLanguage: "en",
      role: "admin",
    },
    {
      _id: new Types.ObjectId("5b9f4f6c9f5c9f6c9f5c9f5d"),
      avatarURL: defaultAvatarURL,
      email: "content_creator@platform.com",
      fullName: "content creator",
      isConfirmed: true,
      password: await bcrypt.hash("Platform_password2022", salt),
      preferredLanguage: "en",
      role: "content_creator",
    },
    {
      _id: new Types.ObjectId("5b9f4f6c9f5c9f6c9f5c9f5e"),
      avatarURL: defaultAvatarURL,
      email: "student@platform.com",
      fullName: "opus student",
      isConfirmed: true,
      password: await bcrypt.hash("Platform_password2022", salt),
      preferredLanguage: "en",
      role: "student",
    },
    {
      _id: new Types.ObjectId("5b9f4f6c9f5c9f6c9f5c9f5f"),
      avatarURL: defaultAvatarURL,
      email: "instructor@platform.com",
      fullName: "opus instructor",
      isConfirmed: true,
      password: await bcrypt.hash("Platform_password2022", salt),
      preferredLanguage: "en",
      role: "instructor",
    },
    {
      _id: new Types.ObjectId("67c99c252ce810cf886c53ef"),
      avatarURL: defaultAvatarURL,
      email: "sales@platform.com",
      fullName: "opus sales",
      isConfirmed: true,
      password: await bcrypt.hash("Platform_password2022", salt),
      preferredLanguage: "en",
      role: "sales",
    },
  ])
}
