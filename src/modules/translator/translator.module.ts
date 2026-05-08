import { Global, Module, Scope } from "@nestjs/common"
import { I18nModule } from "nestjs-i18n"
import { join } from "path"

import { Translator } from "./translator.service"

@Global()
@Module({
  exports: [Translator],
  imports: [
    I18nModule.forRoot({
      fallbackLanguage: "en",
      loaderOptions: {
        path: join(__dirname, "../../../../static/i18n"),
        watch: true,
      },
    }),
  ],
  providers: [
    {
      provide: Translator,
      scope: Scope.REQUEST,
      useClass: Translator,
    },
  ],
})
export class TranslatorModule {}
