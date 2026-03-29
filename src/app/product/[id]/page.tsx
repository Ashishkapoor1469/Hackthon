"use client";
import { ArrowLeft, Phone, MapPin, User, ChevronRight, Loader2, ShoppingBag, Plus, Minus, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { styles } from "@/libs/styles";
import React, { use, useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";

export default function ProductDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { t } = useLanguage();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        const found = data.find((p: any) => p.id === id);
        if(found) setProduct(found);
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      unit: product.unit,
      image: product.image,
      farmerName: product.farmerName,
      farmerPhone: product.phone,
      quantity: quantity
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4 w-full">
         <Loader2 className="w-12 h-12 text-green-700 animate-spin" />
         <span className="font-extrabold text-green-800 tracking-widest text-lg uppercase">Retrieving Farm Data</span>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6 w-full text-center px-4">
         <h1 className="text-4xl sm:text-6xl font-black text-gray-300">404</h1>
         <span className="font-extrabold text-gray-600 text-xl tracking-wide max-w-sm">
           This produce record has been removed from the database via the Admin Command panel.
         </span>
         <Link href="/products" className="bg-green-700 text-white font-bold px-8 py-4 rounded-xl hover:bg-green-800 transition-colors shadow-sm">
           Back to Active Marketplace
         </Link>
      </div>
    );
  }

  const whatsappMessage = encodeURIComponent(
    `Hello ${product.farmerName}, I am interested in buying ${quantity} ${product.unit} of your ${product.name} listed on Digital Mandi.`
  );

  return (
    <main className="pb-24 px-4 sm:px-6 w-full pt-8 flex flex-col gap-10 max-w-6xl mx-auto">
      {/* Back Button */}
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-green-800 font-bold hover:text-green-600 transition-colors bg-green-50/50 w-fit px-5 py-3 rounded-2xl border border-green-200/50 hover:bg-green-100 shadow-sm"
      >
        <ArrowLeft className="w-5 h-5" />
        {t("Back to Products")}
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 w-full">
        {/* Image */}
        <div className="relative rounded-[2.5rem] overflow-hidden shadow-sm h-[400px] md:h-[600px] bg-green-100 border border-[#EBE6DD]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <div className="mb-4 inline-flex">
            <span className="bg-green-100/80 text-green-800 text-xs font-black px-4 py-2 rounded-full border border-green-200 uppercase tracking-widest shadow-sm">
              {t("Verified Farm Fresh")}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#1A2E1A] mb-4 leading-[1.1] tracking-tight">
            {product.name}
          </h1>

          <div className="flex items-end gap-1 mb-6 pb-6 border-b border-[#EBE6DD]">
            <span className="text-5xl sm:text-6xl font-black text-amber-600 tracking-tight">
              ₹{product.price}
            </span>
            <span className="text-2xl font-bold text-amber-700/80 mb-1.5 ml-1">
              /{product.unit}
            </span>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-black text-[#1A2E1A] mb-4 uppercase tracking-wider">
              {t("About this Produce")}
            </h3>
            <p className="text-gray-700 leading-relaxed text-lg font-medium">
              {product.description}
            </p>
          </div>

          {/* Farmer Card */}
          <div className="bg-white rounded-[2rem] p-6 sm:p-8 shadow-sm border border-[#EBE6DD] mb-8 relative overflow-hidden group hover:border-green-200 transition-colors">
            <div className="absolute top-0 left-0 w-3 h-full bg-green-600"></div>
            <h3 className="text-xs uppercase tracking-widest font-black text-green-800/80 mb-5 flex items-center gap-2">
              <User className="w-5 h-5" /> {t("Grown By")}
            </h3>
            <div className="flex flex-col gap-4">
              <span className="text-4xl font-black text-[#1A2E1A] tracking-tight">
                {product.farmerName}
              </span>
              <div className="flex items-center gap-2.5 text-green-800 bg-green-50 w-fit px-5 py-2.5 rounded-xl border border-green-100 shadow-sm">
                <MapPin className="w-5 h-5 text-green-600 shrink-0" />
                <span className="font-extrabold">
                  {product.village}, {product.district}
                </span>
              </div>
            </div>
          </div>

          {/* E-Commerce Actions */}
          <div className="mt-auto bg-gray-50 p-4 border border-gray-200 rounded-[2rem] flex flex-col gap-4 shadow-inner">
             
             {/* Quantity & Cart */}
             <div className="flex flex-col sm:flex-row gap-4 w-full">
               <div className="flex items-center justify-between bg-white border-2 border-green-600 rounded-[1.25rem] p-2 h-16 w-full sm:w-[150px] shrink-0">
                 <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 flex items-center justify-center bg-gray-50 rounded-xl text-green-900 shadow-sm hover:bg-gray-100"><Minus className="w-5 h-5" /></button>
                 <span className="font-black text-xl text-green-950 w-8 text-center">{quantity}</span>
                 <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 flex items-center justify-center bg-gray-50 rounded-xl text-green-900 shadow-sm hover:bg-gray-100"><Plus className="w-5 h-5" /></button>
               </div>
               
               <button 
                  onClick={handleAddToCart}
                  className={`flex-grow flex items-center justify-center gap-3 text-lg font-black h-16 rounded-[1.25rem] transition-all border-2 shadow-sm ${added ? 'bg-green-100 text-green-800 border-green-600' : 'bg-green-700 text-white border-green-700 hover:bg-green-800 lg:hover:-translate-y-1'}`}
               >
                 {added ? <ShieldCheck className="w-6 h-6" /> : <ShoppingBag className="w-6 h-6" />}
                 {added ? "Added successfully!" : "Add to Basket"}
               </button>
             </div>

             {/* Direct Contact */}
             <div className="flex gap-4 border-t border-gray-200 pt-4">
              <a
                href={`https://wa.me/${product.phone.replace("+", "")}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 text-md font-extrabold h-14 bg-white border-2 border-[#25D366] text-[#20bd5a] hover:bg-[#25D366] hover:text-white rounded-2xl shadow-sm transition-all"
              >
                Buy Instantly via WhatsApp
              </a>
             </div>

          </div>
        </div>
      </div>
    </main>
  );
}