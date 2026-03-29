"use client";
import { Sprout } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const { t } = useLanguage();
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const items = el.querySelectorAll<HTMLElement>(".footer-anim");
    gsap.set(items, { opacity: 0, y: 30, force3D: true });

    const ctx = gsap.context(() => {
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        force3D: true,
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="bg-[#1A2E1A] text-green-50/80 pt-12 pb-28 sm:pb-[4rem] px-4 md:py-16 mt-auto rounded-t-[2.5rem] relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between gap-10">
        <div className="footer-anim flex flex-col max-w-sm will-change-transform">
          <Link
            href="/"
            className="flex items-center gap-2 mb-6 group text-white"
          >
            <div className="p-2 rounded-xl">
              <div className="p-1.5 rounded-lg ">
                <Image
                  src={"/images/digitalmandi.png"}
                  className="h-12 w-15"
                  width={40}
                  height={40}
                  alt="Logo"
                />
              </div>
            </div>
            <span className="text-2xl font-black tracking-tight">
              Digital Mandi
            </span>
          </Link>
          <p className="font-medium leading-relaxed">
            {t(
              "Direct from Farm to Customer. Supporting rural agriculture through fair pricing.",
            )}
          </p>
        </div>

        <div className="footer-anim grid grid-cols-2 gap-8 md:gap-16 will-change-transform">
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-extrabold mb-2 tracking-wide uppercase text-sm">
              {t("Quick Links")}
            </h4>
            <Link
              href="/"
              className="hover:text-amber-400 transition-colors font-semibold"
            >
              {t("Home")}
            </Link>
            <Link
              href="/products"
              className="hover:text-amber-400 transition-colors font-semibold"
            >
              {t("Market")}
            </Link>
            <Link
              href="/farmers"
              className="hover:text-amber-400 transition-colors font-semibold"
            >
              {t("Farmers")}
            </Link>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-extrabold mb-2 tracking-wide uppercase text-sm">
              {t("Contact")}
            </h4>
            <Link
              href="/contact"
              className="hover:text-amber-400 transition-colors font-semibold"
            >
              {t("Contact Us")}
            </Link>
            <Link
              href="/help"
              className="hover:text-amber-400 transition-colors font-semibold"
            >
              {t("Help & Support")}
            </Link>
          </div>
        </div>
      </div>

      <div className="footer-anim max-w-5xl mx-auto mt-12 pt-8 border-t border-green-800/50 text-sm font-medium flex flex-col sm:flex-row justify-between items-center gap-4 will-change-transform">
        <span>© 2026 Digital Mandi. {t("All rights reserved.")}</span>
        <span className="flex gap-4">
          <a href="#" className="hover:text-amber-400 transition-colors">
            {t("Privacy")}
          </a>
          <a href="#" className="hover:text-amber-400 transition-colors">
            {t("Terms")}
          </a>
        </span>
      </div>
    </footer>
  );
}
