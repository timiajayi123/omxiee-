"use client";

import { usePathname } from "next/navigation";
import Header from "@/app/myReusableComponents/Header";
import Footer from "@/components/Footer";
import StoreEmail from "@/components/ui/StoreEmail";
import CurrencyPopup from "@/components/ui/CurrencyPopup";
import CountrySelector from "@/components/ui/CountrySelector";

export default function SiteChrome() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return <>
    <Header />
    <StoreEmail />
    <CountrySelector />
    <CurrencyPopup />
    <Footer />
  </>;
}
