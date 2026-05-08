import * as Sentry from "@sentry/nestjs"

Sentry.init({
  dsn: "https://13307ed1756bb51197d72891072c65d3@o4509469726801920.ingest.de.sentry.io/4509485761036368",
  environment: "production",
  sendDefaultPii: true,
})
