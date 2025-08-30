import { Home, ThumbsUp, Star, Search, Compass } from "lucide-react";
import {
  FaFacebookSquare,
  FaTwitterSquare,
  FaYoutubeSquare,
  FaInstagramSquare,
  FaTiktok,
} from "react-icons/fa";

// Menu items.
export const items = [
  {
    title: "หน้าแรก",
    url: "/",
    icon: Home,
  },
  {
    title: "แนะนำ",
    url: "/pick",
    icon: ThumbsUp,
  },
  {
    title: "ยอดนิยม",
    url: "/popular",
    icon: Star,
  },
  {
    title: "Tags",
    url: "/tags",
    icon: Search,
  },
  {
    title: "สำรวจ",
    url: "/explore",
    icon: Compass,
  },
];

export const footerItems = [
  {
    icon: FaFacebookSquare,
    link: "https://web.facebook.com/pantipdotcom",
  },
  {
    icon: FaTwitterSquare,
    link: "https://x.com/Pantip1996",
  },
  {
    icon: FaYoutubeSquare,
    link: "https://www.youtube.com/@pantipchannel",
  },
  {
    icon: FaInstagramSquare,
    link: "https://www.instagram.com/pantipdotcom",
  },
  {
    icon: FaTiktok,
    link: "https://www.tiktok.com/@pantip1996",
  },
];
