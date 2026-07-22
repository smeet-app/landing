"use client";

import * as React from "react";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";

import { cn } from "@/features/shared/lib/utils";

import { Icons } from "@/features/shared/components/icons";
import Image from "next/image";
import { useTheme } from "next-themes";
import { MobileNav } from "./mobile-navigation";

export const siteConfig = {
  name: "smeet",
  mainNav: [] as { title: string; href: string; disabled?: boolean }[],
};

interface MainNavProps {
  children?: React.ReactNode;
}

export function TopNavigation({ children }: MainNavProps) {
  const segment = useSelectedLayoutSegment();
  const [showMobileMenu, setShowMobileMenu] = React.useState<boolean>(false);
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = mounted ? resolvedTheme : "light";
  const items = siteConfig.mainNav;

  return (
    <div className="flex gap-6 md:gap-10 max-w-screen-xl border-none">
      <Link href="/" className="hidden items-center space-x-2 md:flex">
        {!mounted ? (
          <Image src="/meet-black.png" width={120} height={120} alt="logo" />
        ) : currentTheme === "dark" ? (
          <Image src="/meet-white.png" width={120} height={120} alt="logo" />
        ) : (
          <Image src="/meet-black.png" width={120} height={120} alt="logo" />
        )}
      </Link>
      {items?.length ? (
        <nav className="hidden gap-6 md:flex">
          {items?.map((item, index) => (
            <Link
              key={index}
              href={item.disabled ? "#" : item.href}
              className={cn(
                "flex items-center text-sm transition-colors hover:text-foreground",
                item.href.startsWith(`/${segment}`)
                  ? "text-foreground"
                  : "text-foreground/60",
                item.disabled && "cursor-not-allowed opacity-50",
              )}
            >
              {item.title}
            </Link>
          ))}
        </nav>
      ) : null}

      <button
        className="flex items-center space-x-2 md:hidden"
        onClick={() => setShowMobileMenu(!showMobileMenu)}
      >
        {showMobileMenu ? <Icons.close /> : <Icons.logo />}
        <span className="font-bold">Menu</span>
      </button>
      {showMobileMenu && items && (
        <MobileNav items={items}>{children}</MobileNav>
      )}
    </div>
  );
}
