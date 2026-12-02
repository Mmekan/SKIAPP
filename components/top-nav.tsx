"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, CirclePlay, House, ListChecks, User } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const ITEMS = [
  { label: "Home", href: "/", icon: House },
  { label: "Course", href: "/course", icon: BookOpen },
  { label: "SQuiz", href: "/squiz", icon: ListChecks },
  { label: "Study", href: "/study", icon: CirclePlay },
  { label: "Me", href: "/me", icon: User },
];

export function TopNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 hidden border-b border-border bg-background/80 backdrop-blur-md md:block">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-6 px-5 xl:max-w-7xl">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 text-sm font-extrabold tracking-[0.16em]"
        >
          <span className="size-2.5 rounded-full bg-primary ring-4 ring-primary/20" />
          SKI
        </Link>

        <NavigationMenu viewport={false}>
          <NavigationMenuList>
            {ITEMS.map(({ label, href, icon: Icon }) => {
              const active = href === "/" ? pathname === "/" : pathname.startsWith(href);

              return (
                <NavigationMenuItem key={href}>
                  <NavigationMenuLink asChild>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex h-11 items-center gap-2 rounded-full px-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors",
                        active
                          ? "bg-primary/10 text-primary"
                          : "opacity-60 hover:bg-muted hover:opacity-100",
                      )}
                    >
                      <Icon size={18} aria-hidden />
                      <span className="hidden lg:inline">{label}</span>
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex shrink-0 items-center gap-4">
          <Link
            href="/about"
            className="text-xs font-semibold uppercase tracking-[0.16em] opacity-60 transition hover:opacity-100"
          >
            About
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
