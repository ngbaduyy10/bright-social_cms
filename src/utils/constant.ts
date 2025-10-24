import { LayoutDashboard, User, Image, ShieldUser, Megaphone } from "lucide-react";

export const sidebarMenuItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    id: "admins",
    label: "Admins",
    path: "/admins",
    icon: ShieldUser,
  },
  {
    id: "users",
    label: "Users",
    path: "/users",
    icon: User,
  },
  {
    id: "posts",
    label: "Posts",
    path: "/posts",
    icon: Image,
  },
  {
    id: "sponsors",
    label: "Sponsors",
    path: "/sponsors",
    icon: Megaphone,
  },
];

export const userLimit = 10;
export const postLimit = 10;