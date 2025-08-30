import { createClient, RedisClientType } from "redis";

let redis: RedisClientType;

if (!global.redis) {
  global.redis = createClient({
    username: process.env.REDIS_CLOUD_USERNAME,
    password: process.env.REDIS_CLOUD_PASSWORD,
    socket: {
      host: process.env.REDIS_CLOUD_HOST,
      port: Number(process.env.REDIS_CLOUD_PORT || 19541),
    },
  });

  if (!global.redis.isOpen) {
    global.redis.connect();
  }
}

redis = global.redis;

interface CacheOptions {
  key: string;
  value: any;
  ttl: number;
}

class Cache {
  async get(key: string) {
    return await redis.get(key);
  }
  async getExistValue(key: string) {
    const value = await this.get(key);
    return value ? JSON.parse(value) : null;
  }

  async set({ key, value, ttl }: CacheOptions) {
    await redis.set(key, JSON.stringify(value), {
      expiration: {
        type: "EX",
        value: ttl,
      },
    });
  }
}

export default new Cache();
