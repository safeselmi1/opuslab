import { Inject, Injectable, Scope } from "@nestjs/common"
import { REQUEST } from "@nestjs/core"
import { Request } from "express"
import { I18nService } from "nestjs-i18n"

@Injectable({ scope: Scope.REQUEST })
export class Translator {
  constructor(
    private readonly i18n: I18nService,
    @Inject(REQUEST) private readonly request: Request,
  ) {}

  async t(key: string, args: Record<string, any> = {}): Promise<string> {
    const lang = this.request.body?.loggedUser?.preferredLanguage || "en"
    return this.i18n.translate(key, { lang, ...args })
  }
}
