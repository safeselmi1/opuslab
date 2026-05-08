declare namespace NodeJS {
  export interface OnQueueEventEnv {
    AWS_ACCESS_KEY_ID: string
    AWS_REGION: string
    AWS_SECRET_ACCESS_KEY: string
    AZURE_STORAGE_CONNECTION_STRING: string
    BASE_URL: string
    BLOB_STORAGE_CONTAINER_NAME: string
    BUCKET_NAME: string
    CLIENT_URL: string
    DEFAULT_GOOGLE_CALENDAR_ID: string
    DISABLE_EVENT_HUB: number
    ENV: "development" | "production" | "test"
    EVENT_HUB_CONNECTION_STRING: string
    EVENT_HUB_CONSUMER_GROUP: string
    EVENT_HUB_NAME: string
    GMAIL_CLIENT_EMAIL: string
    GMAIL_PRIVATE_KEY: string
    JWT_ACCESS_EXPIRATION_MINUTES: number
    JWT_REFRESH_EXPIRATION_DAYS: number
    JWT_SECRET: string
    MEETINGS_CLIENT_EMAIL: string
    MEETINGS_PRIVATE_KEY: string
    MONGODB_HOST: string
    MONGODB_PASS: string
    MONGODB_PORT: number
    MONGODB_URL: string
    MONGODB_USER: string
    PORT: number
    REDIS_ACCESS_KEY: string
    REDIS_HOST: string
    REDIS_PORT: number
    VERIFY_EMAIL_EXPIRATION_MINUTES: number
    VOUCHER_EXPIRATION_DAYS: number
  }
}
