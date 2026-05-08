import "./instrument"

import { ValidationPipe } from "@nestjs/common"
import { HttpAdapterHost, NestFactory } from "@nestjs/core"
import { NestExpressApplication } from "@nestjs/platform-express"
import * as cookieParser from "cookie-parser"

import { AllExceptionFilter } from "./common/all-exceptions.filter"
import { validationPipeOptions } from "./common/validation-pipe-options"
import * as Morgan from "./configs/morgan"
import { AppModule } from "./modules/app.module"

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule)
  const httpAdapter = app.get(HttpAdapterHost)

  app.useGlobalPipes(new ValidationPipe(validationPipeOptions))

  app.use(Morgan.successHandler)
  app.use(Morgan.errorHandler)

  app.enableCors({
    credentials: true,
    origin: process.env.CLIENT_URL,
  })

  app.use(cookieParser())

  await app.listen(Number(process.env.PORT))
  app.enableShutdownHooks()
}

bootstrap()
