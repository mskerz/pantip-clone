"use client";
import { usePathname } from "next/navigation";

export default function usePath() {
  const pathname = usePathname();
  const staticPath = ["/","/pick","/popular","/explore","/tags"];
  const isRelatedPath =  staticPath.includes(pathname);
  const isHomePage = pathname === "/";
  const isNotHomePage = !isHomePage;
  const isNotHomeAndRelatedPath = !isHomePage && !isRelatedPath;

  return { isRelatedPath, isHomePage, isNotHomePage , isNotHomeAndRelatedPath };
}