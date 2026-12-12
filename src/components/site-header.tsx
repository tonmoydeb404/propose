"use client";

import { Logo } from "@/components/brand/logo";
import { LoginButton } from "@/components/login-button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/context/auth-context";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const SiteHeader = () => {
  const { user, loading, signOut } = useAuth();
  const pathname = usePathname();

  // recipient pages (/alex, /p/...) and the playground are full-screen experiences — no app chrome
  const isAppRoute =
    pathname === "/" ||
    pathname?.startsWith("/dashboard") ||
    pathname?.startsWith("/create");
  if (!isAppRoute) return null;

  return (
    <div className="sticky top-0 z-40 flex justify-center px-4 pt-4">
      <header
        className={cn(
          "flex w-full items-center",
          // the editor and page details are wide two-column screens
          pathname === "/" || pathname === "/dashboard"
            ? "max-w-3xl"
            : "max-w-6xl",
        )}
      >
        <div className="flex w-full items-center justify-between gap-4 rounded-full border border-border bg-card/90 px-3 py-2 shadow-xs backdrop-blur-sm">
          <Link
            href="/"
            className="rounded-full px-3 py-1.5 text-lg"
          >
            <Logo />
          </Link>

          <div className="flex items-center gap-2">
            {!loading && user && (
              <>
                <Button
                  variant="ghost"
                  className="rounded-full"
                  nativeButton={false}
                  render={<Link href="/dashboard">My pages</Link>}
                />
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={
                      <button className="rounded-full">
                        <Avatar>
                          <AvatarImage
                            src={user.photoURL ?? undefined}
                            alt={user.displayName ?? "User"}
                          />
                          <AvatarFallback>
                            {user.displayName?.[0] ?? "U"}
                          </AvatarFallback>
                        </Avatar>
                      </button>
                    }
                  />
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onSelect={() => signOut()}>
                      Sign out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            )}

            {!loading && !user && <LoginButton />}
          </div>
        </div>
      </header>
    </div>
  );
};
