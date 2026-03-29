"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import modi from "@/assets/modi.png";
import crop from "@/assets/t.png";
import r from "@/assets/r.png";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const { t } = useLanguage();

  const badgeRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const cropRef = useRef<HTMLDivElement>(null);
  const rRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Use gsap.set for initial state — avoids Tailwind opacity-0 / GSAP conflict
    gsap.set(
      [eyebrowRef.current, headlineRef.current, descRef.current, ctaRef.current],
      { opacity: 0, y: 30, force3D: true }
    );
    gsap.set(cardRef.current, { opacity: 0, x: 60, force3D: true });
    gsap.set(badgeRef.current, { opacity: 0, y: 20, scale: 0.85, force3D: true });
    if (cropRef.current) gsap.set(cropRef.current, { opacity: 0, x: -20, force3D: true });
    if (rRef.current) gsap.set(rRef.current, { opacity: 0, x: 20, force3D: true });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power2.out", force3D: true } });

      // Left content stagger — kept simple for smoothness
      tl.to(eyebrowRef.current, { opacity: 1, y: 0, duration: 0.5 })
        .to(headlineRef.current, { opacity: 1, y: 0, duration: 0.6 }, "-=0.3")
        .to(descRef.current, { opacity: 1, y: 0, duration: 0.5 }, "-=0.3")
        .to(ctaRef.current, { opacity: 1, y: 0, duration: 0.45 }, "-=0.25");

      // Card slides in
      tl.to(
        cardRef.current,
        { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" },
        "-=0.6"
      );

      // Badge pops up
      tl.to(
        badgeRef.current,
        { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.4)" },
        "-=0.25"
      );

      // Decorative images fade in
      if (cropRef.current) {
        tl.to(cropRef.current, { opacity: 0.2, x: 0, duration: 0.6 }, "-=0.4");
      }
      if (rRef.current) {
        tl.to(rRef.current, { opacity: 0.2, x: 0, duration: 0.6 }, "<");
      }

      // Smooth infinite float — GPU-only transform, no opacity
      gsap.to(cardRef.current, {
        y: -8,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1,
        force3D: true,
      });

      gsap.to(badgeRef.current, {
        y: -5,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.3,
        force3D: true,
      });

      if (cropRef.current) {
        gsap.to(cropRef.current, {
          y: -10,
          duration: 4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 0.5,
          force3D: true,
        });
      }
      if (rRef.current) {
        gsap.to(rRef.current, {
          y: -8,
          duration: 3.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 0.8,
          force3D: true,
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="w-full bg-[#f6f7f2] py-12 md:py-20 px-4 md:px-10">
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row gap-10 items-center">

        {/* LEFT CONTENT */}
        <div>
          <p ref={eyebrowRef} className="text-green-700 font-medium mb-4 text-sm md:text-base">
            {t("Directly from the Earth")}
          </p>

          <h1
            ref={headlineRef}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-green-900 leading-tight mb-6"
          >
            {t("Buy Fresh")}
            <br />
            {t("Directly from")}
            <br />
            <span className="text-green-700">{t("Farmers")}</span>
          </h1>

          <p ref={descRef} className="text-gray-600 text-base md:text-lg mb-8 max-w-xl">
            {t(
              "Eliminating the middleman to bring you the highest quality harvest. Support sustainable agriculture while nourishing your family with premium local produce."
            )}
          </p>

          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4">
            <a
              href="/products"
              className="bg-green-800 hover:bg-green-900 text-white px-6 py-3 rounded-full flex items-center justify-center gap-2 shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5 active:scale-95"
            >
              {t("Explore Today's Harvest")}
              <ArrowRight className="w-5 h-5" />
            </a>

            <a
              href="/farmers"
              className="bg-green-100 text-green-800 px-6 py-3 rounded-full flex items-center justify-center shadow-sm hover:bg-green-200 transition-all hover:-translate-y-0.5 active:scale-95"
            >
              {t("Meet Our Farmers")}
            </a>
          </div>
        </div>

        {/* Decorative Side Images */}
        <div className="hidden md:block">
          <div ref={cropRef} className="absolute left-0 top-1/3 -translate-y-1/2 will-change-transform">
            <Image src={crop} alt="Crop" width={160} height={160} className="object-contain" />
          </div>
          <div ref={rRef} className="absolute right-0 top-1/3 -translate-y-1/2 will-change-transform">
            <Image src={r} alt="Decoration" width={160} height={160} className="object-contain" />
          </div>
        </div>

        {/* RIGHT IMAGE CARD */}
        <div className="relative sm:block hidden justify-center">
          <div ref={cardRef} className="relative bg-white rounded-3xl p-3 shadow-xl will-change-transform">
            <Image
              src={modi}
              alt="Farmer produce"
              width={400}
              height={500}
              className="rounded-2xl h-120 object-cover"
              priority
            />
          </div>

          {/* Floating Badge */}
          <div
            ref={badgeRef}
            className="absolute bottom-4 left-4 bg-white rounded-xl shadow-lg px-4 py-2 flex items-center gap-3 will-change-transform"
          >
            <div className="bg-green-800 text-white p-2 rounded-full">🚚</div>
            <div>
              <p className="text-sm font-semibold text-green-900">{t("Next Day Delivery")}</p>
              <p className="text-xs text-gray-500">{t("From farm to your doorstep")}</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}