"use client";
import { farmers } from "@/data/farmers";
import { MapPin, Phone, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function FarmersPage() {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col min-h-screen relative pt-8 pb-16 px-4 max-w-5xl mx-auto w-full">
      <div className="mb-10 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#1A2E1A] tracking-tight mb-4">{t("Meet Our Farmers")}</h1>
        <p className="text-[#1A2E1A]/70 font-medium text-lg max-w-2xl mx-auto">{t("Connect directly with the people growing your food. We believe in complete transparency and fair trade.")}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        {farmers.map((farmer) => {
          const whatsappMessage = encodeURIComponent(`Hello ${farmer.name}, I found your profile on Digital Mandi and I am interested in your produce.`);
          
          return (
            <div key={farmer.id} className="bg-white rounded-3xl p-6 shadow-sm border border-[#EBE6DD] flex flex-col gap-6 hover:shadow-md transition-shadow">
              <div className="flex gap-5 items-center">
                <div className="w-24 h-24 rounded-full overflow-hidden shrink-0 border-4 border-green-50">
                  <img src={farmer.image} alt={farmer.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold text-[#1A2E1A] tracking-tight">{farmer.name}</h2>
                  <div className="flex items-center gap-1.5 text-green-700 bg-green-50 w-fit px-2.5 py-1 rounded-lg mt-1.5 font-semibold text-sm">
                    <MapPin className="w-4 h-4 shrink-0" />
                    {farmer.village}, {farmer.district}
                  </div>
                </div>
              </div>
              
              <p className="text-gray-600 font-medium leading-relaxed">"{farmer.bio}"</p>
              
              <div className="flex flex-col gap-2 bg-[#F9F6F0] p-4 rounded-2xl">
                <span className="text-xs uppercase tracking-wider font-extrabold text-green-800/80">{t("Primary Crops")}</span>
                <div className="flex flex-wrap gap-2">
                  {farmer.crops.map(crop => (
                    <span key={crop} className="bg-white border border-green-200 text-green-800 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                      {crop}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3 mt-auto pt-4 border-t border-[#EBE6DD]">
                 <a href={`tel:${farmer.phone}`} className="btn-outline flex items-center justify-center gap-2 py-3.5 rounded-xl border-green-700/30 hover:border-green-700 bg-white shadow-sm font-bold">
                   <Phone className="w-4 h-4 fill-current" /> {t("Call")}
                 </a>
                 <a href={`https://wa.me/${farmer.phone.replace('+', '')}?text=${whatsappMessage}`} target="_blank" rel="noopener noreferrer" className="btn-primary border-none bg-[#25D366] hover:bg-[#20bd5a] flex items-center justify-center gap-2 py-3.5 rounded-xl shadow-sm font-bold">
                   <MessageCircle className="w-5 h-5 fill-current" /> {t("WhatsApp")}
                 </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
