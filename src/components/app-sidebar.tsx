"use client";

import {
  CalendarBlank,
  ChartBar,
  ChartLine,
  CloudRain,
  List,
  MapTrifold,
  SignOut,
  SquaresFour,
  UserCircle,
  X,
} from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { logoutAction } from "@/actions/logout";
import { Brand } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type AppUser = {
  name?: string | null;
  location?: string | null;
  role: "farmer" | "admin";
};

function navItems(role: AppUser["role"]) {
  if (role === "admin") {
    return [
      { href: "/admin", label: "Stats", icon: ChartBar },
      { href: "/profile", label: "Profile", icon: UserCircle },
    ];
  }
  return [
    { href: "/dashboard", label: "Dashboard", icon: SquaresFour },
    { href: "/analytics", label: "Analytics", icon: ChartLine },
    { href: "/plots", label: "Plots", icon: MapTrifold },
    { href: "/calendar", label: "Calendar", icon: CalendarBlank },
    { href: "/weather", label: "Weather", icon: CloudRain },
    { href: "/profile", label: "Profile", icon: UserCircle },
  ];
}

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function SidebarNav({
  user,
  onNavigate,
}: {
  user: AppUser;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const home = user.role === "admin" ? "/admin" : "/dashboard";

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center px-4">
        <Brand href={home} />
      </div>
      <nav className="flex flex-1 flex-col gap-1 px-3 py-2" aria-label="Main">
        {navItems(user.role).map((item) => {
          const Icon = item.icon;
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors duration-200",
                active
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              <Icon size={20} weight="regular" aria-hidden />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto border-t border-border px-3 py-4">
        <p className="truncate px-3 text-sm font-medium">{user.name}</p>
        {user.location ? (
          <p className="truncate px-3 text-[12px] text-muted-foreground">
            {user.location}
          </p>
        ) : null}
        <div className="mt-3 flex items-center justify-between px-1">
          <ThemeToggle />
          <form action={logoutAction}>
            <Button variant="ghost" type="submit">
              <SignOut size={16} weight="regular" />
              Log out
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

export function AppSidebar({ user }: { user: AppUser }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 border-r border-border bg-card md:block">
        <SidebarNav user={user} />
      </aside>

      <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border bg-background px-4 md:hidden">
        <Brand href={user.role === "admin" ? "/admin" : "/dashboard"} />
        <Button
          variant="ghost"
          size="icon"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <List size={20} />}
        </Button>
      </header>

      {open ? (
        <div className="fixed inset-0 z-40 md:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-foreground/25"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
          <aside className="relative flex h-full w-64 flex-col border-r border-border bg-card">
            <SidebarNav user={user} onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      ) : null}
    </>
  );
}
