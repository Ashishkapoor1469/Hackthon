"use client";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight, ShieldCheck, UserCircle } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function CartPage() {
  const { t } = useLanguage();
  const { cart, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();
  const [mounted, setMounted] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null);

  useEffect(() => {
    setMounted(true);
    const profile = localStorage.getItem("digital_mandi_user");
    if (profile) setUserProfile(JSON.parse(profile));
  }, []);

  if (!mounted) {
    return (
      <div className="flex flex-col min-h-[70vh] items-center justify-center px-4 w-full text-center">
        <div className="w-16 h-16 border-4 border-green-200 border-t-green-700 rounded-full animate-spin"></div>
      </div>
    );
  }

  const total = getCartTotal();
  const deliveryFee = total > 0 ? 50 : 0;
  const finalTotal = total + deliveryFee;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    
    // Group orders nicely for the WhatsApp message
    const orderItems = cart.map(item => `${item.quantity}x ${item.name} (${item.unit}) - ₹${parseFloat(item.price) * item.quantity}`).join('\n');
    let message = `*NEW ORDER ALERT - Digital Mandi*\n\n*Items:*\n${orderItems}\n\n*Total Order Value:* ₹${finalTotal}`;
    
    if (userProfile?.address) {
      message += `\n\n*Delivery Details:*\n${userProfile.name}\n${userProfile.phone}\n${userProfile.address}`;
    } else {
      message += `\n\n*Delivery Details:* Please ask customer for address.`;
    }

    // Usually you'd send to a central number, or loop and send to individual farmers. We use a central mock number here.
    const platformWhatsAppNumber = "919999999999"; 
    window.open(`https://wa.me/${platformWhatsAppNumber}?text=${encodeURIComponent(message)}`, "_blank");
    clearCart();
  };

  if (cart.length === 0) {
    return (
      <div className="flex flex-col min-h-[70vh] items-center justify-center px-4 w-full text-center">
        <div className="bg-green-50 p-6 rounded-full mb-6">
          <ShoppingBag className="w-16 h-16 text-green-800/40" />
        </div>
        <h1 className="text-3xl font-black text-[#1A2E1A] mb-4">Your basket is empty</h1>
        <p className="text-gray-500 font-medium max-w-sm mx-auto mb-8">Looks like you haven't added any fresh produce from our farmers yet.</p>
        <Link href="/products" className="bg-green-700 hover:bg-green-800 text-white font-black px-8 py-4 rounded-full transition-all shadow-[0_4px_15px_rgb(21,128,61,0.2)] hover:-translate-y-1">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col pt-8 pb-32 px-4 max-w-6xl mx-auto w-full">
      <h1 className="text-4xl md:text-5xl font-black text-[#1A2E1A] tracking-tight mb-8">Your Basket</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14">
        {/* Cart Items List */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {cart.map((item) => (
            <div key={item.id} className="bg-white border text-sm border-[#EBE6DD] rounded-[1.5rem] sm:rounded-[2rem] p-3 sm:p-5 flex flex-row items-start sm:items-center gap-3 sm:gap-5 shadow-sm">
               <img src={item.image} alt={item.name} className="w-20 h-24 sm:w-28 sm:h-28 rounded-xl sm:rounded-2xl object-cover shrink-0" />
               
               <div className="flex flex-col flex-grow w-full h-full justify-between">
                  <div className="flex justify-between items-start w-full gap-2">
                    <div>
                      <h3 className="font-black text-[#1A2E1A] text-sm sm:text-xl mb-0.5 sm:mb-1 line-clamp-2">{item.name}</h3>
                      <p className="text-gray-500 font-bold mb-2 sm:mb-3 text-[10px] sm:text-sm">{item.farmerName}</p>
                    </div>
                    <span className="font-black text-amber-600 text-sm sm:text-xl shrink-0">₹{parseFloat(item.price) * item.quantity}</span>
                  </div>
                  
                  <div className="flex items-center justify-between w-full mt-auto">
                    <div className="flex items-center bg-gray-50 border border-gray-200 rounded-full p-1 shadow-sm scale-90 sm:scale-100 origin-left">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center bg-white rounded-full text-green-900 border border-gray-100 shadow-sm hover:bg-gray-100"><Minus className="w-3 h-3 sm:w-4 sm:h-4" /></button>
                      <span className="w-8 sm:w-10 text-center font-black text-green-950 text-xs sm:text-base">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center bg-white rounded-full text-green-900 border border-gray-100 shadow-sm hover:bg-gray-100"><Plus className="w-3 h-3 sm:w-4 sm:h-4" /></button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700 bg-red-50 p-2 sm:p-2.5 rounded-full transition-colors">
                      <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                  </div>
               </div>
            </div>
          ))}
        </div>

        {/* Checkout Panel */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-[#EBE6DD] rounded-[2rem] p-6 sm:p-8 shadow-sm sticky top-24">
             <h2 className="text-2xl font-black text-[#1A2E1A] mb-6">Order Summary</h2>
             
             <div className="flex flex-col gap-4 text-gray-600 font-bold mb-6 pb-6 border-b border-dashed border-gray-200">
               <div className="flex justify-between">
                 <span>Subtotal</span>
                 <span className="text-green-950">₹{total}</span>
               </div>
               <div className="flex justify-between">
                 <span>Platform Transport</span>
                 <span className="text-green-950">₹{deliveryFee}</span>
               </div>
             </div>
             
             <div className="flex justify-between items-end mb-8">
                <span className="text-lg font-black text-[#1A2E1A]">Total</span>
                <span className="text-4xl font-black text-amber-600 tracking-tight">₹{finalTotal}</span>
             </div>

             {userProfile ? (
                <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mb-6 relative group overflow-hidden">
                   <div className="absolute top-0 right-0 p-2 opacity-10">
                      <ShieldCheck className="w-16 h-16 text-green-800" />
                   </div>
                   <h4 className="text-xs uppercase tracking-widest font-black text-green-800 mb-2">Delivery Active</h4>
                   <p className="font-bold text-green-950 truncate">{userProfile.name}</p>
                   <p className="text-sm font-medium text-green-800/80 truncate w-10/12">{userProfile.address}</p>
                   <Link href="/profile" className="text-xs font-bold text-amber-600 hover:text-amber-700 mt-2 inline-block">Edit Details</Link>
                </div>
             ) : (
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6 flex items-start gap-3">
                   <UserCircle className="w-6 h-6 text-amber-600 shrink-0" />
                   <div>
                     <p className="text-sm font-bold text-amber-900 mb-1">Missing Delivery Address</p>
                     <Link href="/profile" className="text-xs font-bold text-amber-700 bg-amber-100 px-3 py-1 rounded-full border border-amber-300 inline-block">Setup Profile to Order</Link>
                   </div>
                </div>
             )}
             
             <button 
                onClick={handleCheckout}
                disabled={!userProfile}
                className="w-full bg-green-700 hover:bg-green-800 disabled:opacity-50 disabled:hover:bg-green-700 disabled:cursor-not-allowed text-white font-black py-5 rounded-2xl shadow-[0_8px_30px_rgb(21,128,61,0.2)] transition-all text-lg flex items-center justify-center gap-2"
             >
               Confirm via WhatsApp <ArrowRight className="w-6 h-6" />
             </button>
             <p className="text-center text-xs font-bold text-gray-400 mt-4 uppercase tracking-widest flex items-center justify-center gap-1 group-hover:text-green-600"><ShieldCheck className="w-4 h-4" /> Secure End-to-End Encrypted</p>
          </div>
        </div>
      </div>
    </div>
  );
}
