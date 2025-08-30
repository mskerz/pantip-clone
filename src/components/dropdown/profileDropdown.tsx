"use client";
import Link from "next/link";
import { Avatar , AvatarImage} from "../ui/avatar";
import {DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger} from "../ui/dropdown-menu"
function ProfileAvatarDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger  >
        <Avatar className="rounded-full" >
          <AvatarImage src="https://p.ptcdn.info/818/014/000/6748989_16762362510363_l.jpg" alt="User Avatar" />
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem asChild><Link href="/user/6748989">Profile</Link></DropdownMenuItem>
        <DropdownMenuItem>Settings</DropdownMenuItem>
        <DropdownMenuItem>Logout</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
export default ProfileAvatarDropdown