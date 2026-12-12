"use client";

import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/context/auth-context";
import type { ReactNode } from "react";

export const Providers = ({ children }: { children: ReactNode }) => (
  <AuthProvider>
    <TooltipProvider>{children}</TooltipProvider>
  </AuthProvider>
);
