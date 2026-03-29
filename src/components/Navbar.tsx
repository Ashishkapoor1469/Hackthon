"use client";
import { User, ShoppingBag, Languages, Menu, Sprout } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";
export default function Navbar() {
  const { t, toggleLang, lang } = useLanguage();
  const { getTotalItems } = useCart();
  const [mounted, setMounted] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    gsap.set(navRef.current, { y: -70, opacity: 0, force3D: true });
    if (linksRef.current)
      gsap.set(Array.from(linksRef.current.children), {
        opacity: 0,
        y: -10,
        force3D: true,
      });
    if (actionsRef.current)
      gsap.set(Array.from(actionsRef.current.children), {
        opacity: 0,
        scale: 0.88,
        force3D: true,
      });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power2.out", force3D: true },
      });

      tl.to(navRef.current, { y: 0, opacity: 1, duration: 0.55 });

      if (linksRef.current) {
        tl.to(
          Array.from(linksRef.current.children),
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.07 },
          "-=0.25",
        );
      }

      if (actionsRef.current) {
        tl.to(
          Array.from(actionsRef.current.children),
          {
            opacity: 1,
            scale: 1,
            duration: 0.35,
            stagger: 0.06,
            ease: "back.out(1.3)",
          },
          "-=0.3",
        );
      }
    });

    return () => ctx.revert();
  }, []);

  const totalItems = mounted ? getTotalItems() : 0;

  return (
    <nav
      ref={navRef}
      className="bg-white/90 backdrop-blur border-b border-[#EBE6DD] sticky top-0 z-50 shadow-sm"
    >
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="text-white p-1.5 rounded-lg transition-colors">
            <Image
              src={"/images/digitalmandi.png"}
              className="h-12 w-15"
              width={40}
              height={40}
              alt="Logo"
            />
          </div>
          <span className="text-xl font-extrabold text-[#1A2E1A] tracking-tight">
            Digital Mandi
          </span>
        </Link>

        <div ref={linksRef} className="hidden md:flex items-center gap-6 mr-6">
          <Link
            href="/products"
            className="text-sm text-green-900 border-b-2 border-transparent hover:border-green-700 font-bold transition-all p-1"
          >
            {t("Market")}
          </Link>
          <Link
            href="/farmers"
            className="text-sm text-green-900 border-b-2 border-transparent hover:border-green-700 font-bold transition-all p-1"
          >
            {t("Farmers")}
          </Link>
          <Link
            href="/sustainability"
            className="text-sm text-green-900 border-b-2 border-transparent hover:border-green-700 font-bold transition-all p-1"
          >
            {t("Sustainability")}
          </Link>
          <Link
            href="/contact"
            className="text-sm text-green-900 border-b-2 border-transparent hover:border-green-700 font-bold transition-all p-1"
          >
            {t("Contact Us")}
          </Link>
        </div>

        <div ref={actionsRef} className="flex items-center gap-3">
          <button
            title="Toggle Language"
            onClick={toggleLang}
            className="px-2 sm:px-3 py-1.5 sm:py-2 text-green-800 hover:bg-green-50 rounded-full transition-colors flex items-center gap-1 sm:gap-1.5 justify-center border border-green-200 hover:scale-105 active:scale-95"
          >
            <Languages className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-[10px] sm:text-xs font-black sm:font-bold uppercase">
              {lang}
            </span>
          </button>

          <Link
            href="/profile"
            title="User Profile"
            className="p-1 sm:p-1.5 text-green-800 hover:bg-green-50 rounded-full transition-colors hidden sm:flex items-center justify-center border border-transparent overflow-hidden hover:scale-110 active:scale-95"
          >
            {(() => {
              const profilePic =
                mounted && typeof window !== "undefined"
                  ? JSON.parse(
                      localStorage.getItem("digital_mandi_user") || "{}",
                    ).profilePic
                  : null;
              return profilePic ? (
                <img
                  src={profilePic}
                  alt="Profile"
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover"
                />
              ) : (
                <User className="w-5 h-5 sm:w-6 sm:h-6" />
              );
            })()}
          </Link>

          <Link
            href="/cart"
            title="Cart"
            className="p-2 text-white bg-amber-500 hover:bg-amber-600 rounded-full transition-colors flex items-center justify-center shadow-sm relative group hover:scale-110 active:scale-95"
          >
            <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-red-600 text-white text-[10px] sm:text-xs font-extrabold w-[18px] sm:w-[22px] h-[18px] sm:h-[22px] flex items-center justify-center rounded-full shadow-[0_4px_10px_rgb(220,38,38,0.5)] border-2 border-white z-10">
                {totalItems}
              </span>
            )}
          </Link>

          <button
            title="Menu"
            className="p-2 text-green-800 hover:bg-green-50 rounded-full transition-colors md:hidden border border-transparent hover:scale-110 active:scale-95"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>
  );
}
