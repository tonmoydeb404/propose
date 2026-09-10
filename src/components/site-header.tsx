"use client";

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
import Link from "next/link";
import { usePathname } from "next/navigation";

export const SiteHeader = () => {
  const { user, loading, signOut } = useAuth();
  const pathname = usePathname();

  if (pathname?.startsWith("/playground")) return null;

  return (
    <div className="sticky top-0 z-40 flex justify-center px-4 pt-4">
      <header className="flex w-full max-w-3xl items-center justify-between gap-4 rounded-full border border-border bg-card/90 px-3 py-2 shadow-xs backdrop-blur-sm">
        <Link
          href="/"
          className="rounded-full px-3 py-1.5 text-lg font-extrabold text-primary"
        >
          Propose
        </Link>

        <div className="flex items-center gap-2">
          {!loading && user && (
            <>
              <Button
                variant="ghost"
                className="rounded-full"
                nativeButton={false}
                render={<Link href="/dashboard">Dashboard</Link>}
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
      </header>
    </div>
  );
};
