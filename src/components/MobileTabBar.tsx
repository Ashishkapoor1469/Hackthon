"use client";
import Link from 'next/link';
import { Home, Store, User, MoreHorizontal, Leaf, HelpCircle, PhoneCall, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useEffect, useState } from 'react';

export default function MobileTabBar() {
  const { t } = useLanguage();
  const [profilePic, setProfilePic] = useState("");
  const [isMoreOpen, setIsMoreOpen] = useState(false);

  useEffect(() => {
    const profile = localStorage.getItem("digital_mandi_user");
    if (profile) {
      const data = JSON.parse(profile);
      setProfilePic(data.profilePic || "");
    }
  }, []);

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#EBE6DD] flex justify-around items-center py-2.5 sm:hidden z-50 shadow-[0_-8px_30px_-15px_rgba(21,66,18,0.12)] rounded-t-[1.5rem] px-2 pb-safe mb-1">
        <Link href="/" onClick={() => setIsMoreOpen(false)} className="flex flex-col items-center gap-1 text-green-700 w-full group">
          <div className="bg-green-100 p-1.5 rounded-2xl group-active:scale-95 transition-transform">
            <Home className="w-5 h-5 text-green-800" />
          </div>
          <span className="text-[10px] font-extrabold tracking-tight">{t("Home")}</span>
        </Link>
        
        <Link href="/products" onClick={() => setIsMoreOpen(false)} className="flex flex-col items-center gap-1 text-gray-500 hover:text-green-700 transition-colors w-full group">
          <div className="p-1.5 rounded-2xl group-active:scale-95 transition-transform">
            <Store className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-bold tracking-tight group-hover:font-extrabold">{t("Product")}</span>
        </Link>
        
        <Link href="/profile" onClick={() => setIsMoreOpen(false)} className="flex flex-col items-center gap-1 text-gray-500 hover:text-green-700 transition-colors w-full group">
          <div className="p-1 rounded-2xl group-active:scale-95 transition-transform overflow-hidden">
            {profilePic ? (
              <img src={profilePic} alt="Profile" className="w-7 h-7 rounded-full object-cover border-2 border-transparent group-hover:border-green-700" />
            ) : (
              <div className="p-0.5">
                <User className="w-5 h-5" />
              </div>
            )}
          </div>
          <span className="text-[10px] font-bold tracking-tight group-hover:font-extrabold">{t("Profile")}</span>
        </Link>

        <button onClick={() => setIsMoreOpen(!isMoreOpen)} className="flex flex-col items-center gap-1 text-gray-500 hover:text-green-700 transition-colors w-full group">
          <div className={`p-1.5 rounded-2xl transition-transform ${isMoreOpen ? 'bg-gray-100 text-green-700' : 'group-active:scale-95'}`}>
            {isMoreOpen ? <X className="w-5 h-5" /> : <MoreHorizontal className="w-5 h-5" />}
          </div>
          <span className="text-[10px] font-bold tracking-tight group-hover:font-extrabold">{t("More")}</span>
        </button>
      </div>

      {isMoreOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40 sm:hidden backdrop-blur-sm transition-opacity" onClick={() => setIsMoreOpen(false)} />
          <div className="fixed bottom-[85px] left-4 right-4 bg-white rounded-3xl shadow-2xl border border-[#EBE6DD] z-50 sm:hidden p-3 flex flex-col gap-2 animate-in slide-in-from-bottom-4 fade-in duration-200">
            <Link href="/sustainability" onClick={() => setIsMoreOpen(false)} className="flex items-center gap-4 p-4 text-green-950 hover:bg-green-50 active:bg-green-100 rounded-2xl transition-colors font-black">
              <div className="bg-green-100 p-2 rounded-xl text-green-700"><Leaf className="w-6 h-6" /></div>
              {t("Sustainability")}
            </Link>
            <Link href="/help" onClick={() => setIsMoreOpen(false)} className="flex items-center gap-4 p-4 text-green-950 hover:bg-green-50 active:bg-green-100 rounded-2xl transition-colors font-black">
              <div className="bg-amber-100 p-2 rounded-xl text-amber-700"><HelpCircle className="w-6 h-6" /></div>
              {t("Help & Support")}
            </Link>
            <Link href="/contact" onClick={() => setIsMoreOpen(false)} className="flex items-center gap-4 p-4 text-green-950 hover:bg-green-50 active:bg-green-100 rounded-2xl transition-colors font-black">
              <div className="bg-blue-100 p-2 rounded-xl text-blue-700"><PhoneCall className="w-6 h-6" /></div>
              {t("Contact Us")}
            </Link>
          </div>
        </>
      )}
    </>
  );
}
