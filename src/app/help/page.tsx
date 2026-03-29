import { HelpCircle, ChevronDown, Package, Shield, CreditCard, Sprout } from "lucide-react";

export default function HelpPage() {
  const faqs = [
    { 
      q: "How are prices determined on Digital Mandi?", 
      a: "Prices are updated daily based on live mandi rates. This process is fully transparent to both farmers and consumers. We ensure farmers get the lion's share by eliminating unnecessary intermediaries." 
    },
    { 
      q: "Is there a minimum order value for delivery?", 
      a: "Yes, standard delivery requires a minimum order of ₹300. Smaller orders can still be placed but may incur a small logistics fee to compensate our delivery partners." 
    },
    { 
      q: "How long does delivery take?", 
      a: "To ensure maximum freshness, we aggregate local produce and typically deliver within 12-24 hours directly from nearby partner farms." 
    },
    {
      q: "How do I become a registered farmer?",
      a: "You can sign up as a farmer by visiting our nearest Digital Mandi kiosk or completing the KYC process within the app. Our onboarding team will verify your details within 48 hours."
    },
    {
      q: "What payment methods are supported?",
      a: "We support all major payment methods including UPI, Credit/Debit cards, Net Banking, and Wallet payments. Cash on Delivery is available for verified users."
    }
  ];

  return (
    <div className="flex flex-col min-h-[75vh] py-12 px-4 max-w-4xl mx-auto w-full">
      <div className="text-center mb-12">
        <div className="inline-flex bg-amber-100 text-amber-700 p-3 rounded-2xl mb-6">
          <HelpCircle className="w-10 h-10" />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-[#1A2E1A] tracking-tight mb-4">
          Help & Support
        </h1>
        <p className="text-lg text-gray-500 font-medium max-w-xl mx-auto">
          Find answers to your questions, track your orders, and learn how to get the most out of Digital Mandi.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        <div className="bg-green-50 p-6 rounded-3xl text-center flex flex-col items-center hover:-translate-y-1 transition-transform cursor-pointer">
            <div className="bg-white p-3 rounded-2xl shadow-sm mb-4"><Package className="w-6 h-6 text-green-700" /></div>
            <h3 className="font-bold text-green-950 mb-1">Orders</h3>
            <p className="text-sm text-green-800/80">Track and manage</p>
        </div>
        <div className="bg-amber-50 p-6 rounded-3xl text-center flex flex-col items-center hover:-translate-y-1 transition-transform cursor-pointer">
            <div className="bg-white p-3 rounded-2xl shadow-sm mb-4"><CreditCard className="w-6 h-6 text-amber-700" /></div>
            <h3 className="font-bold text-amber-950 mb-1">Payments</h3>
            <p className="text-sm text-amber-800/80">Methods & refunds</p>
        </div>
        <div className="bg-blue-50 p-6 rounded-3xl text-center flex flex-col items-center hover:-translate-y-1 transition-transform cursor-pointer">
            <div className="bg-white p-3 rounded-2xl shadow-sm mb-4"><Shield className="w-6 h-6 text-blue-700" /></div>
            <h3 className="font-bold text-blue-950 mb-1">Security</h3>
            <p className="text-sm text-blue-800/80">Account & privacy</p>
        </div>
        <div className="bg-orange-50 p-6 rounded-3xl text-center flex flex-col items-center hover:-translate-y-1 transition-transform cursor-pointer">
            <div className="bg-white p-3 rounded-2xl shadow-sm mb-4"><Sprout className="w-6 h-6 text-orange-700" /></div>
            <h3 className="font-bold text-orange-950 mb-1">Farming</h3>
            <p className="text-sm text-orange-800/80">Mandi processes</p>
        </div>
      </div>
      
      <div className="bg-white rounded-[2rem] p-6 md:p-10 border border-[#EBE6DD] shadow-sm">
        <h2 className="text-2xl font-black text-gray-900 mb-8 border-b border-gray-100 pb-4">Frequently Asked Questions</h2>
        
        <div className="flex flex-col gap-4">
          {faqs.map((faq, idx) => (
            <details key={idx} className="bg-gray-50/50 group rounded-2xl border border-[#EBE6DD] overflow-hidden [&_summary::-webkit-details-marker]:hidden">
              <summary className="font-bold text-gray-900 p-5 md:p-6 cursor-pointer flex justify-between items-center bg-white hover:bg-gray-50 transition-colors">
                <span className="pr-6">{faq.q}</span>
                <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform shrink-0" />
              </summary>
              <div className="p-5 md:p-6 pt-0 md:pt-0 text-gray-600 leading-relaxed font-medium bg-white">
                <div className="mt-2 border-t border-gray-100 pt-4">
                  {faq.a}
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
      
      <div className="mt-12 text-center bg-green-700 text-white rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -top-10 opacity-10"><HelpCircle className="w-40 h-40" /></div>
        <div className="text-left relative z-10">
          <h3 className="text-2xl font-black mb-2">Still need help?</h3>
          <p className="font-medium text-green-100">Our support team is available from 9 AM to 6 PM every day.</p>
        </div>
        <button className="bg-white text-green-800 px-8 py-4 rounded-xl font-bold hover:bg-green-50 transition-colors w-full sm:w-auto shrink-0 relative z-10">
          Contact Support
        </button>
      </div>
    </div>
  );
}
