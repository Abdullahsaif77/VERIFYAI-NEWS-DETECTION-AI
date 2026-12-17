
"use client";

import { usePathname } from "next/navigation";
import{ Header } from "../components/header"
import LandingNavbar from "@/components/landing/landing-navbar";

export default function SiteShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isLandingPage = pathname === "/";

  return (
    <>
      {isLandingPage ? <LandingNavbar /> : <Header />}

      {children}

      {!isLandingPage && (
        <footer className="border-t border-border px-6 py-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} VerifyAI. All rights reserved.
        </footer>
      )}
    </>
  );
}
