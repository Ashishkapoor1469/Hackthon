"use client";
import ProductCard from "@/components/ProductCard";
import { Search, Loader2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ProductsPage() {
  const { t } = useLanguage();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All Categories");
  const [searchQuery, setSearchQuery] = useState("");

  const headerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const filtersRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => { setProducts(data); setLoading(false); });
  }, []);

  // Entrance animations on mount
  useEffect(() => {
    gsap.set(headerRef.current, { opacity: 0, y: 28, force3D: true });
    gsap.set(searchRef.current, { opacity: 0, y: 18, force3D: true });
    if (filtersRef.current) gsap.set(Array.from(filtersRef.current.children), { opacity: 0, scale: 0.88, force3D: true });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power2.out", force3D: true } });
      tl.to(headerRef.current, { opacity: 1, y: 0, duration: 0.6 })
        .to(searchRef.current, { opacity: 1, y: 0, duration: 0.5 }, "-=0.35")
        .to(
          filtersRef.current ? Array.from(filtersRef.current.children) : [],
          { opacity: 1, scale: 1, duration: 0.4, stagger: 0.07, ease: "back.out(1.3)" },
          "-=0.3"
        );
    });

    return () => ctx.revert();
  }, []);

  // Animate grid cards when loaded or filter/search changes
  useEffect(() => {
    if (!loading && gridRef.current) {
      const items = Array.from(gridRef.current.children);
      gsap.set(items, { opacity: 0, y: 30, force3D: true });
      const ctx = gsap.context(() => {
        gsap.to(items, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: "power2.out", force3D: true });
      });
      return () => ctx.revert();
    }
  }, [loading, activeCategory, searchQuery]);

  const getFilteredProducts = () => {
    return products.filter((p) => {
      const q = searchQuery.toLowerCase();
      if (q && !p.name.toLowerCase().includes(q) && !p.description?.toLowerCase().includes(q)) return false;
      if (activeCategory === "All Categories") return true;
      if (activeCategory === "Vegetables" && /tomato|cabbage|onion|potato|vegetable|veg/i.test(p.name)) return true;
      if (activeCategory === "Grains" && /rice|wheat|gehu|grain/i.test(p.name)) return true;
      if (activeCategory === "Pantry" && /honey|spice|dal|sugar/i.test(p.name)) return true;
      if (p.category === activeCategory) return true;
      return false;
    });
  };

  const displayedProducts = getFilteredProducts();

  const CategoryTab = ({ name }: { name: string }) => {
    const isActive = activeCategory === name;
    return (
      <span
        onClick={() => setActiveCategory(name)}
        className={`text-sm md:text-base cursor-pointer px-6 py-3 rounded-xl transition-all shadow-sm select-none ${
          isActive
            ? "bg-green-800 text-white font-extrabold shadow-[0_4px_15px_rgb(21,128,61,0.2)] scale-105"
            : "bg-white text-gray-600 font-bold border-2 border-transparent hover:border-green-200 hover:bg-green-50 hover:text-green-800 hover:scale-105"
        }`}
      >
        {t(name)}
      </span>
    );
  };

  return (
    <div className="flex flex-col min-h-screen relative pt-8 pb-16 px-4 max-w-6xl mx-auto w-full">
      <div ref={headerRef} className="mb-12 text-center will-change-transform">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-[#1A2E1A] tracking-tight mb-4 sm:mb-5">
          {t("Direct Marketplace")}
        </h1>
        <p className="text-[#1A2E1A]/70 font-medium text-base sm:text-lg md:text-xl max-w-2xl mx-auto">
          {t("Browse completely fresh produce delivered straight from the farm.")}
        </p>
      </div>

      <div ref={searchRef} className="relative max-w-2xl mx-auto mb-12 w-full will-change-transform">
        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
          <Search className="h-6 w-6 text-green-700/80" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search for tomatoes, rice, honey..."
          className="w-full bg-white border border-[#EBE6DD] text-green-900 rounded-2xl py-5 pl-16 pr-6 focus:outline-none focus:border-green-700 focus:ring-4 focus:ring-green-700/10 transition-all font-bold text-lg shadow-sm hover:shadow-md"
        />
      </div>

      <div ref={filtersRef} className="flex flex-wrap gap-3 mb-12 justify-center pb-4 border-b border-[#EBE6DD] select-none">
        <CategoryTab name="All Categories" />
        <CategoryTab name="Vegetables" />
        <CategoryTab name="Grains" />
        <CategoryTab name="Pantry" />
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <Loader2 className="w-12 h-12 text-green-700 animate-spin" />
          <span className="font-bold text-green-800 tracking-wider">Parsing Inventory...</span>
        </div>
      ) : (
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10 w-full mb-10">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          {displayedProducts.length === 0 && (
            <div className="col-span-1 sm:col-span-2 lg:col-span-3 text-center py-24 rounded-3xl border-2 border-dashed border-gray-200">
              <p className="text-xl font-bold text-gray-400">No products match your search or filter.</p>
              <button
                onClick={() => { setSearchQuery(""); setActiveCategory("All Categories"); }}
                className="mt-4 text-green-700 font-bold border-b border-green-700"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
