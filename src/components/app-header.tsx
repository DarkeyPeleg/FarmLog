"use client";

import { List, SignOut, X } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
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

export function AppHeader({ user }: { user: AppUser }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const links =
    user.role === "admin"
      ? [{ href: "/admin", label: "Stats" }]
      : [
          { href: "/dashboard", label: "Dashboard" },
          { href: "/plots", label: "Plots" },
        ];

  return (
    <header className="sticky top-0 z-20 h-16 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        <Brand href={user.role === "admin" ? "/admin" : "/dashboard"} />
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "inline-flex min-h-11 items-center text-sm font-medium text-muted-foreground",
                pathname === link.href || pathname.startsWith(`${link.href}/`)
                  ? "border-b-2 border-primary text-primary"
                  : "hover:text-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <div className="text-right text-sm">
            <p className="font-medium">{user.name}</p>
            {user.location ? (
              <p className="text-[12px] text-muted-foreground">{user.location}</p>
            ) : null}
          </div>
          <form action={logoutAction}>
            <Button variant="ghost" type="submit">
              Log out
            </Button>
          </form>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <List size={20} />}
        </Button>
      </div>
      {open ? (
        <div className="border-t border-border bg-background px-4 py-4 md:hidden">
          <nav className="flex flex-col">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center text-sm font-medium"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="mt-3 text-sm font-medium">{user.name}</p>
          {user.location ? (
            <p className="text-[12px] text-muted-foreground">{user.location}</p>
          ) : null}
          <div className="mt-3 flex items-center justify-between">
            <ThemeToggle />
            <form action={logoutAction}>
              <Button variant="ghost" type="submit">
                <SignOut size={16} />
                Log out
              </Button>
            </form>
          </div>
        </div>
      ) : null}
    </header>
  );
}
