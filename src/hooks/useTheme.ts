"use client";

import  {useEffect} from "react";
import { useTheme as useNextTheme } from "next-themes";
import { useThemeStore } from "@/store/themeStore";

export function useTheme() {
  const { theme: nextTheme, setTheme: setNextTheme } = useNextTheme();
  const { theme, setTheme ,toggleTheme} = useThemeStore();

  // ซิงค์สถานะธีมจาก next-themes ไป zustand
  useEffect(() => {
    if (nextTheme === "light" || nextTheme === "dark") {
      setTheme(nextTheme);
    }
  }, [nextTheme, setTheme]);

  const toggle = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setNextTheme(newTheme); // เปลี่ยนธีม next-themes
    toggleTheme(); // เปลี่ยนธีมใน zustand
  };

  return {
    theme,
    setTheme: (newTheme: "light" | "dark") => {
      setNextTheme(newTheme);
      setTheme(newTheme);
    },
    toggle,
  };
}
