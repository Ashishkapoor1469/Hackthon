"use client";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ContactPage() {
  const { t } = useLanguage();
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Set initial states via GSAP — no Tailwind opacity-0 conflict
    gsap.set(headerRef.current, { opacity: 0, y: 30, force3D: true });
    if (cardsRef.current) gsap.set(Array.from(cardsRef.current.children), { opacity: 0, y: 40, force3D: true });
    gsap.set(formRef.current, { opacity: 0, y: 35, force3D: true });

    const ctx = gsap.context(() => {
      gsap.to(headerRef.current, { opacity: 1, y: 0, duration: 0.65, ease: "power2.out", force3D: true });

      if (cardsRef.current) {
        gsap.to(Array.from(cardsRef.current.children), {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power2.out", force3D: true,
          scrollTrigger: { trigger: cardsRef.current, start: "top 85%", once: true },
        });
      }

      gsap.to(formRef.current, {
        opacity: 1, y: 0, duration: 0.65, ease: "power2.out", force3D: true,
        scrollTrigger: { trigger: formRef.current, start: "top 87%", once: true },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="flex flex-col min-h-[75vh] py-12 px-4 max-w-4xl mx-auto w-full">
      <div ref={headerRef} className="text-center mb-12 will-change-transform">
        <h1 className="text-4xl md:text-5xl font-black text-[#1A2E1A] tracking-tight mb-4">{t("Contact Us")}</h1>
        <p className="text-lg text-gray-500 font-medium max-w-xl mx-auto">
          {t("We are here to help you get the best farm produce. Reach out to our team for any inquiries, support, or feedback.")}
        </p>
      </div>

      <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="bg-white rounded-3xl p-8 border border-[#EBE6DD] shadow-sm flex flex-col items-center text-center gap-4 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 will-change-transform">
          <div className="bg-green-100 text-green-700 w-16 h-16 rounded-2xl flex items-center justify-center transform -rotate-6 hover:rotate-0 transition-transform duration-300">
            <Phone className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-green-950 mt-2">{t("Phone")}</h2>
          <p className="text-gray-600 text-sm">{t("Give us a call anytime from 9 AM to 6 PM (Mon-Sat).")}</p>
          <a href="tel:+919999999999" className="text-green-700 font-black text-lg hover:text-green-800 transition-colors mt-auto">
            +91 99999 99999
          </a>
        </div>

        <div className="bg-white rounded-3xl p-8 border border-[#EBE6DD] shadow-sm flex flex-col items-center text-center gap-4 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 will-change-transform">
          <div className="bg-amber-100 text-amber-700 w-16 h-16 rounded-2xl flex items-center justify-center transform rotate-3 hover:rotate-0 transition-transform duration-300">
            <Mail className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-amber-950 mt-2">{t("Email")}</h2>
          <p className="text-gray-600 text-sm">{t("Send us an email for general inquiries and partnerships.")}</p>
          <a href="mailto:support@digitalmandi.com" className="text-amber-700 font-black text-lg hover:text-amber-800 transition-colors mt-auto block truncate w-full">
            support@digitalmandi.com
          </a>
        </div>

        <div className="bg-white rounded-3xl p-8 border border-[#EBE6DD] shadow-sm flex flex-col items-center text-center gap-4 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 will-change-transform">
          <div className="bg-blue-100 text-blue-700 w-16 h-16 rounded-2xl flex items-center justify-center transform -rotate-3 hover:rotate-0 transition-transform duration-300">
            <MapPin className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-blue-950 mt-2">{t("Office")}</h2>
          <p className="text-gray-600 text-sm">Agri-Tech Park, Sector 4<br />New Delhi, India</p>
          <a href="#" className="text-blue-700 font-black text-lg hover:text-blue-800 transition-colors mt-auto">
            {t("Get Directions")}
          </a>
        </div>
      </div>

      <div ref={formRef} className="bg-white rounded-[2rem] p-8 md:p-12 border border-[#EBE6DD] shadow-sm will-change-transform">
        <h2 className="text-2xl font-black text-[#1A2E1A] mb-8">{t("Send a Message")}</h2>
        <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1 mb-2 block">{t("Full Name")}</label>
              <input required placeholder="e.g. Aman Kumar" className="w-full border-2 rounded-2xl p-4 focus:border-green-700 outline-none font-bold text-green-950 bg-gray-50/50 transition-colors" />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1 mb-2 block">{t("Email Address")}</label>
              <input required type="email" placeholder="aman@example.com" className="w-full border-2 rounded-2xl p-4 focus:border-green-700 outline-none font-bold text-green-950 bg-gray-50/50 transition-colors" />
            </div>
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1 mb-2 block">{t("Message")}</label>
            <textarea required rows={4} placeholder="How can we help you?" className="w-full border-2 rounded-2xl p-4 focus:border-green-700 outline-none font-medium text-green-950 bg-gray-50/50 resize-none transition-colors" />
          </div>
          <button type="submit" className="mt-2 w-full md:w-auto md:ml-auto md:px-12 font-black py-4 rounded-2xl transition-all text-lg flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white shadow-[0_8px_30px_rgb(21,128,61,0.2)] hover:-translate-y-1 hover:shadow-[0_12px_35px_rgb(21,128,61,0.3)] active:translate-y-0">
            {t("Send Message")} <Send className="w-5 h-5 ml-2" />
          </button>
        </form>
      </div>
    </div>
  );
}
