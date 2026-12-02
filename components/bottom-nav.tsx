"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, CirclePlay, House, ListChecks, User } from "lucide-react";
import { cn } from "@/lib/utils";

const ITEMS = [
  { label: "Home", href: "/", icon: House },
  { label: "Course", href: "/course", icon: BookOpen },
  { label: "SQuiz", href: "/squiz", icon: ListChecks },
  { label: "Study", href: "/study", icon: CirclePlay },
  { label: "Me", href: "/me", icon: User },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Sections"
      className="fixed inset-x-3 bottom-3 z-20 flex items-center justify-around rounded-full border border-border bg-card p-2 shadow-xl md:hidden"
    >
      {ITEMS.map(({ label, href, icon: Icon }) => {
        const active = href === "/" ? pathname === "/" : pathname.startsWith(href);

        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex h-10 items-center rounded-full px-3 transition-colors",
              active
                ? "gap-2 bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted",
            )}
          >
            <Icon size={22} strokeWidth={2} aria-hidden />
            <span
              className={cn(
                "overflow-hidden whitespace-nowrap text-xs font-medium transition-all duration-200",
                active ? "max-w-20 opacity-100" : "max-w-0 opacity-0",
              )}
            >
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
