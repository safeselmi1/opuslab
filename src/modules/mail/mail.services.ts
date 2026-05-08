import * as fs from "node:fs/promises"
import * as path from "node:path"

import { Injectable } from "@nestjs/common"
import { gmail_v1, google } from "googleapis"
import * as handlebars from "handlebars"

import { IMailService, SendEmailArgs } from "./i-mail.services"

@Injectable()
export class MailService implements IMailService {
  private gmail = GoogleApiGmailInstance.getInstance()

  async sendEmail(args: SendEmailArgs) {
    const templatePath = path.join(
      __dirname,
      "../../../../static/normal-email-template.hbs",
    )

    const data = await fs.readFile(templatePath, { encoding: "utf8" })
    const template = handlebars.compile(data)
    const body = template({
      body: args.text,
      subject: args.subject,
    })

    const emailLines = [
      `From: "OPUSLAB EDTECH" <info@opuslab-edtech.com>`,
      `To: ${args.to}`,
      `Subject: ${args.subject}`,
      `Content-Type: text/html; charset="UTF-8"`,
      "",
      body,
    ]

    const email = emailLines.join("\r\n")
    const base64EncodedEmail = Buffer.from(email)
      .toString("base64")
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "")

    await this.gmail.users.messages.send({
      requestBody: { raw: base64EncodedEmail },
      userId: "me",
    })
  }
}

class GoogleApiGmailInstance {
  private static instance: gmail_v1.Gmail
  constructor() {}

  static getInstance(): gmail_v1.Gmail {
    if (!GoogleApiGmailInstance.instance) {
      const auth = new google.auth.JWT({
        email: process.env.GMAIL_CLIENT_EMAIL,
        key: process.env.GMAIL_PRIVATE_KEY,
        scopes: ["https://www.googleapis.com/auth/gmail.send"],
        subject: "info@opuslab-edtech.com",
      })

      GoogleApiGmailInstance.instance = google.gmail({ auth, version: "v1" })
    }

    return GoogleApiGmailInstance.instance
  }
}
