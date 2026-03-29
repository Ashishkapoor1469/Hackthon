"use client";
import { Leaf, Truck, Users, Droplet } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SustainabilityPage() {
  const { t } = useLanguage();
  const heroRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Set initial states
    if (heroRef.current) {
      gsap.set(Array.from(heroRef.current.children), { opacity: 0, y: 30, force3D: true });
    }
    if (cardsRef.current) {
      gsap.set(Array.from(cardsRef.current.children), { opacity: 0, y: 40, force3D: true });
    }

    const ctx = gsap.context(() => {
      if (heroRef.current) {
        gsap.to(Array.from(heroRef.current.children), {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: "power2.out", force3D: true,
        });
      }

      if (cardsRef.current) {
        gsap.to(Array.from(cardsRef.current.children), {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power2.out", force3D: true,
          scrollTrigger: { trigger: cardsRef.current, start: "top 84%", once: true },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="flex flex-col min-h-screen relative pt-8 pb-16 px-4 max-w-4xl mx-auto w-full">
      <div ref={heroRef} className="mb-14 text-center">
        <div className="inline-flex bg-green-100 p-4 rounded-full mb-6">
          <Leaf className="w-10 h-10 text-green-700" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#1A2E1A] tracking-tight mb-4 text-balance">
          {t("Our Ecological Promise")}
        </h1>
        <p className="text-[#1A2E1A]/80 font-medium text-lg md:text-xl max-w-2xl mx-auto leading-relaxed text-balance">
          {t("Digital Mandi isn't just about better prices.")}{" "}
          {t("Every direct purchase is a vote for a healthier agricultural ecosystem. Let's make a difference.")}
        </p>
      </div>

      <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-[#EBE6DD] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 will-change-transform">
          <Truck className="w-12 h-12 text-amber-500 mb-6" />
          <h3 className="text-2xl font-bold text-green-950 mb-4">{t("Zero Middleman Miles")}</h3>
          <p className="text-gray-600 font-medium leading-relaxed">
            {t("Traditional produce travels through 4-5 intermediaries and wholesale markets, increasing carbon emissions significantly. Our direct-to-consumer model cuts transportation emissions by up to 60%.")}
          </p>
        </div>

        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-[#EBE6DD] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 will-change-transform">
          <Users className="w-12 h-12 text-amber-500 mb-6" />
          <h3 className="text-2xl font-bold text-green-950 mb-4">{t("Fair Rural Incomes")}</h3>
          <p className="text-gray-600 font-medium leading-relaxed">
            {t("By removing wholesale agents, farmers earn up to 40% more for their harvest. This economic security allows them to invest in sustainable, long-term farming practices rather than desperate yield-chasing.")}
          </p>
        </div>

        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-[#EBE6DD] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 will-change-transform">
          <Droplet className="w-12 h-12 text-amber-500 mb-6" />
          <h3 className="text-2xl font-bold text-green-950 mb-4">{t("Promoting Organic")}</h3>
          <p className="text-gray-600 font-medium leading-relaxed">
            {t("We actively prioritize and highlight farmers who use minimal pesticides, drip irrigation, and heritage seeds. Premium positioning for organic goods heavily incentivizes ecological stewardship.")}
          </p>
        </div>

        <div className="bg-green-800 p-8 rounded-[2rem] shadow-md text-green-50 flex flex-col justify-center items-center text-center hover:bg-green-700 transition-colors duration-300">
          <h3 className="text-3xl font-extrabold mb-4 text-white">{t("Join the Movement")}</h3>
          <p className="opacity-90 font-medium mb-8">
            {t("Every direct purchase is a vote for a healthier agricultural ecosystem. Let's make a difference.")}
          </p>
          <Link
            href="/products"
            className="bg-amber-500 hover:bg-amber-400 text-white font-bold py-4 px-8 rounded-full transition-all w-full shadow-sm text-lg hover:shadow-[0_8px_25px_rgba(245,158,11,0.4)] hover:-translate-y-0.5 active:scale-95"
          >
            {t("Start Shopping")}
          </Link>
        </div>
      </div>
    </div>
  );
}
