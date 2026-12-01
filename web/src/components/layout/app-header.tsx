import { useLocation } from "react-router-dom";
import { Bell, ChevronDown, UserRound } from "lucide-react";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { platformNavigation } from "@/config/navigation";

export function AppHeader() {
  const { pathname } = useLocation();

  const currentPage = platformNavigation.find((item) => item.url === pathname);

  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b bg-card px-4 md:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <SidebarTrigger />

        <Separator orientation="vertical" className="h-5" />

        <div className="min-w-0">
          <h1 className="truncate text-sm font-semibold md:text-base">
            {currentPage?.title ?? "Dashboard"}
          </h1>
          <p className="hidden text-xs text-muted-foreground sm:block">
            Platform Administration
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" aria-label="Notifications" disabled>
          <Bell className="size-5" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="ghost" className="gap-2 px-2" />}
          >
            <Avatar className="size-8">
              <AvatarFallback>
                <UserRound className="size-4" />
              </AvatarFallback>
            </Avatar>

            <span className="hidden text-sm font-medium sm:inline">
              Demo Admin
            </span>

            <ChevronDown className="hidden size-4 sm:inline" />
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuLabel>Demo Administrator</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem disabled>Profile Settings</DropdownMenuItem>
            <DropdownMenuItem disabled>Sign Out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
