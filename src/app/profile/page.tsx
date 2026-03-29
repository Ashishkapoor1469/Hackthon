"use client";
import { User, MapPin, Phone, ShieldCheck, Truck } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function ProfilePage() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [profilePic, setProfilePic] = useState("");
  const [saved, setSaved] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const profile = localStorage.getItem("digital_mandi_user");
    if (profile) {
      const data = JSON.parse(profile);
      setName(data.name || "");
      setPhone(data.phone || "");
      setAddress(data.address || "");
      setProfilePic(data.profilePic || "");
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("digital_mandi_user", JSON.stringify({ name, phone, address, profilePic }));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (!mounted) {
    return (
      <div className="flex flex-col min-h-[85vh] pt-8 pb-16 px-4 max-w-4xl mx-auto w-full flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-green-200 border-t-green-700 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="flex z-30 flex-col min-h-[85vh] pt-8 pb-16 px-4 max-w-4xl mx-auto w-full">
      <div className="mb-10 flex flex-col items-center">
        <div 
          className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-4 border-4 border-green-50 shadow-sm relative text-green-700 cursor-pointer overflow-hidden group"
          onClick={() => document.getElementById("profilePicInput")?.click()}
          title="Click to change profile picture"
        >
           {profilePic ? (
             <img src={profilePic} alt="Profile" className="w-full h-full object-cover" />
           ) : (
             name ? <User className="w-10 h-10 group-hover:scale-110 transition-transform" /> : <User className="w-10 h-10 opacity-40 group-hover:scale-110 transition-transform" />
           )}
           <div className="absolute bottom-0 right-0 bg-green-600 text-white p-1.5 rounded-full border-2 border-white z-10">
             <ShieldCheck className="w-4 h-4" />
           </div>
           <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="text-white text-[10px] font-bold">Edit</span>
           </div>
        </div>
        <input 
          type="file" 
          id="profilePicInput" 
          accept="image/*" 
          className="hidden" 
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              const reader = new FileReader();
              reader.onloadend = () => setProfilePic(reader.result as string);
              reader.readAsDataURL(file);
            }
          }} 
        />
        <h1 className="text-3xl font-black text-[#1A2E1A] tracking-tight">{name || "Guest User"}</h1>
        <p className="text-gray-500 font-bold tracking-widest text-sm uppercase mt-1">Consumer Account</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <div className="bg-white rounded-[2rem] p-6 sm:p-10 shadow-sm border border-[#EBE6DD]">
            <h2 className="text-2xl font-black text-[#1A2E1A] mb-8 flex items-center gap-2">
               Delivery Details
            </h2>
            
            <form onSubmit={handleSave} className="flex flex-col gap-6">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1 mb-2 block flex items-center gap-2"><User className="w-4 h-4" /> Full Name</label>
                <input 
                  required 
                  value={name} 
                  onChange={v => setName(v.target.value)} 
                  placeholder="e.g. Aman Kumar"
                  className="w-full border-2 rounded-2xl p-4 focus:border-green-700 outline-none font-bold text-green-950 bg-gray-50/50 transition-colors" 
                />
              </div>
              
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1 mb-2 block flex items-center gap-2"><Phone className="w-4 h-4" /> Phone Number</label>
                <input 
                  required 
                  type="tel"
                  value={phone} 
                  onChange={v => setPhone(v.target.value)} 
                  placeholder="e.g. +91 9999999999"
                  className="w-full border-2 rounded-2xl p-4 focus:border-green-700 outline-none font-bold text-green-950 bg-gray-50/50 transition-colors" 
                />
              </div>
              
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1 mb-2 block flex items-center gap-2"><MapPin className="w-4 h-4" /> Delivery Address</label>
                <textarea 
                  required 
                  rows={3}
                  value={address} 
                  onChange={v => setAddress(v.target.value)} 
                  placeholder="Enter your full street address, city, and zip code..."
                  className="w-full border-2 rounded-2xl p-4 focus:border-green-700 outline-none font-medium text-green-950 bg-gray-50/50 resize-none transition-colors" 
                ></textarea>
              </div>

              <button 
                type="submit" 
                className={`mt-4 w-full font-black py-5 rounded-2xl transition-all text-lg flex items-center justify-center gap-2 ${
                  saved 
                  ? "bg-green-100 text-green-800 border-[3px] border-green-600 scale-[0.98]" 
                  : "bg-green-700 hover:bg-green-800 text-white shadow-[0_8px_30px_rgb(21,128,61,0.2)] hover:-translate-y-1"
                }`}
              >
                {saved ? <ShieldCheck className="w-6 h-6 shrink-0" /> : null}
                {saved ? "Profile Secured & Saved!" : "Save Profile Details"}
              </button>
            </form>
          </div>
        </div>
        
        <div className="flex flex-col gap-6">
          <div className="bg-amber-50 rounded-3xl p-6 border border-amber-200">
             <Truck className="w-8 h-8 text-amber-600 mb-4" />
             <h3 className="text-lg font-black text-amber-900 mb-2">Faster Checkout</h3>
             <p className="text-amber-800/80 font-medium text-sm leading-relaxed">Saving your profile links your address instantly to any checkout flow, allowing direct routing of farmer produce to your doorstep.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
