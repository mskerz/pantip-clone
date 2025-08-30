
"use client";

import { Sun , Moon } from "lucide-react";
import { Button } from "../ui/button";
import { useThemeStore } from "@/store/themeStore";
import { useTheme } from "@/hooks/useTheme";

function ToggleThemeButton() {
  const { theme, toggle } = useTheme();

  return (
    <Button variant={"ghost"} onClick={toggle}>
      {theme === "light" ? <Moon /> : <Sun />}
    </Button>
  )
}
export default ToggleThemeButton