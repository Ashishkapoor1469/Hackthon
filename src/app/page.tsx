"use client";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";
import { ArrowRight, Leaf, Shield, Truck, Coins } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import ImpactSection from "@/components/Impactpage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const { t } = useLanguage();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const whyTitleRef = useRef<HTMLHeadingElement>(null);
  const whyCardsRef = useRef<HTMLDivElement>(null);
  const productsTitleRef = useRef<HTMLDivElement>(null);
  const productsGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => { setProducts(data); setLoading(false); });
  }, []);

  useEffect(() => {
    // Set initial states
    gsap.set(whyTitleRef.current, { opacity: 0, y: 25, force3D: true });
    if (whyCardsRef.current) gsap.set(Array.from(whyCardsRef.current.children), { opacity: 0, y: 40, force3D: true });
    gsap.set(productsTitleRef.current, { opacity: 0, y: 20, force3D: true });

    const ctx = gsap.context(() => {
      gsap.to(whyTitleRef.current, {
        opacity: 1, y: 0, duration: 0.65, ease: "power2.out", force3D: true,
        scrollTrigger: { trigger: whyTitleRef.current, start: "top 87%", once: true },
      });

      if (whyCardsRef.current) {
        gsap.to(Array.from(whyCardsRef.current.children), {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: "power2.out", force3D: true,
          scrollTrigger: { trigger: whyCardsRef.current, start: "top 84%", once: true },
        });
      }

      gsap.to(productsTitleRef.current, {
        opacity: 1, y: 0, duration: 0.6, ease: "power2.out", force3D: true,
        scrollTrigger: { trigger: productsTitleRef.current, start: "top 90%", once: true },
      });
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!loading && productsGridRef.current) {
      gsap.set(Array.from(productsGridRef.current.children), { opacity: 0, y: 35, force3D: true });
      const ctx = gsap.context(() => {
        gsap.to(Array.from(productsGridRef.current!.children), {
          opacity: 1, y: 0, duration: 0.55, stagger: 0.1, ease: "power2.out", force3D: true,
          scrollTrigger: { trigger: productsGridRef.current, start: "top 92%", once: true },
        });
      });
      return () => ctx.revert();
    }
  }, [loading]);

  return (
    <div className="flex flex-col min-h-screen relative pt-4 pb-16 w-full overflow-x-hidden">
      <Hero />

      {/* Why Choose Digital Mandi */}
      <div className="max-w-6xl mx-auto px-4 w-full mb-12 sm:mb-20">
        <div className="bg-white rounded-[2rem] shadow-sm border border-[#EBE6DD] p-8 md:p-12">
          <h2 ref={whyTitleRef} className="text-center text-3xl font-black text-[#1A2E1A] mb-10 tracking-tight will-change-transform">
            {t("Why Choose Digital Mandi?")}
          </h2>

          <div ref={whyCardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-100">
            <div className="flex flex-col items-center pt-4 md:pt-0 px-4 will-change-transform">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 hover:scale-110 transition-transform duration-300">
                <Coins className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-extrabold text-green-950 mb-3">{t("Fairer Prices")}</h3>
              <p className="text-gray-600 font-medium">
                {t("Farmers earn an average of 40% more while you pay 20% less by removing urban distributors.")}
              </p>
            </div>

            <div className="flex flex-col items-center pt-8 md:pt-0 px-4 will-change-transform">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 hover:scale-110 transition-transform duration-300">
                <Truck className="w-8 h-8 text-green-700" />
              </div>
              <h3 className="text-xl font-extrabold text-green-950 mb-3">{t("Harvested Today")}</h3>
              <p className="text-gray-600 font-medium">
                {t("Bypassing wholesale mandis ensures your food reaches your table days faster and significantly fresher.")}
              </p>
            </div>

            <div className="flex flex-col items-center pt-8 md:pt-0 px-4 will-change-transform">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 hover:scale-110 transition-transform duration-300">
                <Shield className="w-8 h-8 text-blue-700" />
              </div>
              <h3 className="text-xl font-extrabold text-green-950 mb-3">{t("Clear Origins")}</h3>
              <p className="text-gray-600 font-medium">
                {t("You scan the farmer's directory, verify their practices, and buy locally sourced ingredients with total confidence.")}
              </p>
            </div>
          </div>
        </div>
      </div>

      <ImpactSection />

      {/* Products Section */}
      <div className="max-w-6xl mx-auto px-4 w-full" id="products">
        <div ref={productsTitleRef} className="flex items-baseline justify-between mb-8 border-b border-gray-100 pb-4 will-change-transform">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-2 rounded-lg hidden sm:block">
              <Leaf className="w-6 h-6 text-green-700" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1A2E1A] tracking-tight">
              {t("Fresh from Farmers")}
            </h2>
          </div>
          <Link href="/products" className="text-green-700 font-extrabold sm:text-lg flex items-center gap-1.5 hover:text-green-800 transition-colors bg-green-50 px-4 py-2 rounded-full hover:bg-green-100 hover:shadow-sm">
            See All <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-12 h-12 border-4 border-green-200 border-t-green-700 rounded-full animate-spin" />
            <span className="font-bold text-green-800 tracking-wider">Syncing Marketplace...</span>
          </div>
        ) : (
          <div ref={productsGridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10 w-full mb-10">
            {products.slice(0, 3).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
            {products.length === 0 && (
              <div className="col-span-1 sm:col-span-2 lg:col-span-3 text-center py-12 rounded-3xl border-2 border-dashed border-gray-200">
                <p className="text-lg font-bold text-gray-500">No active products found on the database.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}