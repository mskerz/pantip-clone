"use client";
import { usePathname } from "next/navigation";

import ToggleThemeButton from "../button/theme";
import SearchInput from "../ui/custom/search-input";
import PantipLogo from "../element/PantipLogo";
import ProfileAvatarDropdown from "../dropdown/profileDropdown";

import PantipBannerRandom from "../element/PantipBannerRandom";
import usePath from "@/hooks/usePath";
import PantipBanner from "../element/PantipBanner";

function Navbar() {
  const { isNotHomeAndRelatedPath } = usePath();

  return (
    <>
      {/* Banner - จะ scroll ไปด้วย */}
      { isNotHomeAndRelatedPath && <PantipBanner />}

      {/* Navbar - sticky อยู่ด้านบนตลอด */}
      <nav className="sticky top-0 bg-white dark:bg-[#2c2a48] z-50 shadow-md  ">
        <div className="container mx-auto max-w-7xl flex items-center justify-between  px-9   ">
          <PantipLogo />
          {/* Middle: Search Bar */}
          <SearchInput />

          {/* Right: Actions */}
          <div className="flex items-center space-x-4">
            <ToggleThemeButton />
            <ProfileAvatarDropdown />
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
