
"use client";

import { usePathname } from "next/navigation";
import{ Header } from "../components/header"
import LandingNavbar from "@/components/landing/landing-navbar";
import LandingFooter from "@/components/landing/landing-footer";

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

     {isLandingPage && <LandingFooter />}
{!isLandingPage && <footer>...</footer>}
    </>
  );
}
