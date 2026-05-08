import * as winston from "winston"

class Logger {
  private static instance: Logger
  private logger: winston.Logger

  private constructor() {
    this.logger = winston.createLogger({
      format: winston.format.combine(
        process.env.ENV === "development"
          ? winston.format.colorize()
          : winston.format.uncolorize(),
        winston.format.splat(),
        winston.format.printf(({ level, message }) => `${level}: ${message}`),
      ),
      level: process.env.ENV === "development" ? "debug" : "info",
      transports: [
        new winston.transports.Console({
          stderrLevels: ["error"],
        }),
      ],
    })
  }

  public static getLogger() {
    const _logger = Logger.getLoggerInstance()
    return _logger.logger
  }

  public static getLoggerInstance() {
    if (!Logger.instance) {
      Logger.instance = new Logger()
    }
    return Logger.instance
  }
}

export const logger = Logger.getLogger()
