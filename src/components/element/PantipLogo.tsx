"use client";

import { useTheme } from "@/hooks/useTheme";
import Image from "next/image";
import Link from "next/link";

const logoTheme = [
    "/pantip.png",
    "/pantip-light.png"
]
function PantipLogo() {
    const {theme} = useTheme(); 
    const logoSrc =  theme === "dark" ? logoTheme[0] : logoTheme[1];
  return (
    <Link href="/" className="flex items-center space-x-2">
      <Image src={logoSrc} alt="Logo" width={40} height={40} />
    </Link>
  );
}
export default PantipLogo;
