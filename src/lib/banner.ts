import { randomBanner } from "@/constants/banner";


export function getRandomBanner(tag?: string) {
  const filtered = tag
    ? randomBanner.filter(b => b.tag === tag)
    : randomBanner;
  return filtered[Math.floor(Math.random() * filtered.length)];
}