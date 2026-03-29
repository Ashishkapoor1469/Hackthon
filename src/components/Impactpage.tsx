"use client";

import Image from "next/image";
import farm from "@/assets/farm.jpeg";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/context/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

export default function ImpactSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const stat1Ref = useRef<HTMLParagraphElement>(null);
  const stat2Ref = useRef<HTMLParagraphElement>(null);
  const stat3Ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    // Set initial states
    gsap.set(leftRef.current, { opacity: 0, x: -50, force3D: true });
    gsap.set(rightRef.current, { opacity: 0, x: 50, force3D: true });

    const ctx = gsap.context(() => {
      const trigger = { trigger: el, start: "top 80%", once: true };

      gsap.to(leftRef.current, {
        opacity: 1, x: 0, duration: 0.8, ease: "power2.out", force3D: true,
        scrollTrigger: trigger,
      });

      gsap.to(rightRef.current, {
        opacity: 1, x: 0, duration: 0.8, ease: "power2.out", force3D: true,
        scrollTrigger: trigger,
      });

      // Counter animations
      const counters = [
        { ref: stat1Ref, end: 150, format: (v: number) => `${Math.floor(v)}+` },
        { ref: stat2Ref, end: 12, format: (v: number) => `${Math.floor(v)}K+` },
        { ref: stat3Ref, end: 2, format: (v: number) => `₹${Math.floor(v)}Cr+` },
      ];

      counters.forEach(({ ref, end, format }) => {
        if (!ref.current) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: end,
          duration: 1.8,
          ease: "power1.out",
          scrollTrigger: { trigger: el, start: "top 75%", once: true },
          onUpdate: () => {
            if (ref.current) ref.current.textContent = format(obj.val);
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-[#f6f7f2] py-16 px-4 md:px-10">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center bg-green-50 rounded-3xl p-6 md:p-10 shadow-sm">

        {/* LEFT CONTENT */}
        <div ref={leftRef} className="will-change-transform">
          <h2 className="text-3xl md:text-5xl font-extrabold text-green-900 mb-4">
            {t("Empowering Rural Communities.")}
          </h2>

          <div className="w-16 h-1 bg-amber-500 mb-6 rounded-full" />

          <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-8 max-w-xl">
            {t(
              "Digital Mandi is more than just a marketplace. We directly connect farmers to buyers, eliminating middlemen and increasing farmer income. Our platform supports sustainable agriculture while delivering fresh produce to consumers at fair prices."
            )}
          </p>

          <p className="text-gray-600 text-sm md:text-base mb-10 max-w-xl">
            {t(
              "With growing adoption across regions, we are building a trusted ecosystem where farmers can sell confidently and customers receive farm-fresh products quickly and transparently."
            )}
          </p>

          {/* STATS */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <p ref={stat1Ref} className="text-2xl md:text-3xl font-bold text-green-900">0+</p>
              <p className="text-sm text-gray-600">{t("Villages Connected")}</p>
            </div>
            <div>
              <p ref={stat2Ref} className="text-2xl md:text-3xl font-bold text-green-900">0K+</p>
              <p className="text-sm text-gray-600">{t("Farmers Onboarded")}</p>
            </div>
            <div>
              <p ref={stat3Ref} className="text-2xl md:text-3xl font-bold text-green-900">₹0Cr+</p>
              <p className="text-sm text-gray-600">{t("Total Sales")}</p>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div ref={rightRef} className="relative will-change-transform">
          <div className="rounded-3xl overflow-hidden shadow-lg">
            <Image
              src={farm}
              alt="Farm"
              width={600}
              height={500}
              className="object-cover w-full h-[350px] md:h-[450px]"
            />
          </div>
          <div className="absolute inset-0 rounded-3xl bg-green-900/10" />
        </div>

      </div>
    </section>
  );
}