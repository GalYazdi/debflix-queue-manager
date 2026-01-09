import IORedis from 'ioredis';
import { config } from 'dotenv';
config()

export const connection = new IORedis({
    host: process.env.REDIS_URL,
    port: 6379
})
