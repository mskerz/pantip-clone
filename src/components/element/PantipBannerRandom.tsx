"use client";

import { randomBanner ,gradientBannersClass } from "@/constants/banner";
import Link from "next/link";

function PantipBannerRandom() { 

    const banner = randomBanner[Math.floor(Math.random() * randomBanner.length)];
   const gradientClass = gradientBannersClass[Math.floor(Math.random() * gradientBannersClass.length)];

  return (
    <Link href={`/tag/${banner.tag}`} className={`w-full h-50 text-primary flex items-center justify-center py-2  bg-gradient-to-r  ${gradientClass}`}>
      <span className="text-4xl">{banner.text}</span>
    </Link>
  );
}
export default PantipBannerRandom;

