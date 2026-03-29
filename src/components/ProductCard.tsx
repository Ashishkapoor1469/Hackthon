"use client";
import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import Image from "next/image";
import { useRef, useEffect } from "react";
import gsap from "gsap";

export default function ProductCard({ product }: { product: any }) {
  const { t } = useLanguage();
  const cardRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const onEnter = () => {
      gsap.to(el, { y: -6, scale: 1.02, duration: 0.3, ease: "power2.out" });
    };
    const onLeave = () => {
      gsap.to(el, { y: 0, scale: 1, duration: 0.4, ease: "power2.out" });
    };

    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);

    return () => {
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <Link
      ref={cardRef}
      href={`/product/${product.id}`}
      className="group flex flex-col bg-white rounded-[2rem] overflow-hidden border border-[#EBE6DD] shadow-sm hover:shadow-xl hover:border-green-200 transition-shadow duration-300 will-change-transform"
    >
      <div className="h-44 md:h-56 lg:h-64 overflow-hidden relative bg-green-50">
        <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur text-green-800 text-[10px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
          {t("Fresh from Farmers")}
        </div>
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={300}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
      </div>

      <div className="p-5 md:p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2 gap-4">
          <h3 className="text-xl sm:text-2xl font-extrabold text-[#1A2E1A] tracking-tight line-clamp-2">
            {product.name}
          </h3>
          <div className="flex flex-col items-end shrink-0">
            <span className="text-2xl font-black text-amber-600">₹{product.price}</span>
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest mt-0.5">
              /{product.unit}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-gray-500 mb-6 text-sm font-medium">
          <MapPin className="w-4 h-4 text-green-600 shrink-0" />
          <span className="truncate">
            {product.village}, {product.district}
          </span>
        </div>

        <div className="mt-auto pt-4 border-t border-[#EBE6DD] flex items-center justify-between text-green-700 font-bold group-hover:text-green-600 transition-colors">
          <span>{t("Buy Direct Now")}</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 border border-transparent group-hover:border-green-200 rounded-full p-0.5 transition-all" />
        </div>
      </div>
    </Link>
  );
}