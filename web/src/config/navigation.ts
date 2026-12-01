
import {
  LayoutDashboard,
  School,
  Users,
  CreditCard,
  Settings,
  type LucideIcon,
} from "lucide-react";

export type NavigationItem = {
  title: string;
  url: string;
  icon: LucideIcon;
};

export const platformNavigation: NavigationItem[] = [
  {
    title: "Overview",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Schools",
    url: "/schools",
    icon: School,
  },
  {
    title: "Administrators",
    url: "/administrators",
    icon: Users,
  },
  {
    title: "Subscriptions",
    url: "/subscriptions",
    icon: CreditCard,
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
];
