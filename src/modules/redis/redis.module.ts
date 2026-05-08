import {
  DynamicModule,
  FactoryProvider,
  Module,
  ModuleMetadata,
} from "@nestjs/common"
import IORedis, { Redis, RedisOptions } from "ioredis"

export const IORedisKey = "IORedis"

type RedisAsyncModuleOptions = {
  useFactory: (
    ...args: Array<any>
  ) => Promise<RedisModuleOptions> | RedisModuleOptions
} & Pick<FactoryProvider, "inject"> &
  Pick<ModuleMetadata, "imports">

type RedisModuleOptions = {
  connectionOptions: RedisOptions
  onClientReady?: (client: Redis) => void
}

@Module({})
export class RedisModule {
  static async registerAsync({
    imports,
    inject,
    useFactory,
  }: RedisAsyncModuleOptions): Promise<DynamicModule> {
    const redisProvider = {
      inject,
      provide: IORedisKey,
      useFactory: async (...args: Array<any>) => {
        const { connectionOptions, onClientReady } = await useFactory(...args)
        const client = await new IORedis(connectionOptions)
        onClientReady?.(client)
        return client
      },
    }

    return {
      exports: [redisProvider],
      imports,
      module: RedisModule,
      providers: [redisProvider],
    }
  }
}
