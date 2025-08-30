// types/redis.d.ts
import { RedisClientType } from "redis";

declare global {
  // เพิ่ม property redis เข้าไปใน globalThis
  var redis: RedisClientType | undefined;
}
