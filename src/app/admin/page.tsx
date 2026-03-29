"use client";
import { useState, useEffect } from "react";
import { Shield, Trash2, Plus, Info, Store } from "lucide-react";

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [products, setProducts] = useState<any[]>([]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [unit, setUnit] = useState("kg");
  const [farmerName, setFarmerName] = useState("");
  const [village, setVillage] = useState("");
  const [district, setDistrict] = useState("");
  const [phone, setPhone] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "ashish1234") {
      setIsAuthenticated(true);
      fetchProducts();
    } else {
      alert("Incorrect Password!");
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Failed to fetch products");
    }
  };

  const handleDelete = async (id: string) => {
    if (
      confirm(
        "Are you sure you want to completely remove this produce from the marketplace?",
      )
    ) {
      await fetch(`/api/products?id=${id}`, { method: "DELETE" });
      fetchProducts();
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const fallbackImage =
      "https://images.unsplash.com/photo-1596591606975-97ee5cef3a1e?auto=format&fit=crop&q=80&w=800";
    const newProduct = {
      name,
      price,
      unit,
      farmerName,
      village,
      district,
      phone,
      description,
      image: image.trim() !== "" ? image : fallbackImage,
    };

    await fetch("/api/products", {
      method: "POST",
      body: JSON.stringify(newProduct),
      headers: { "Content-Type": "application/json" },
    });

    setName("");
    setPrice("");
    setFarmerName("");
    setVillage("");
    setDistrict("");
    setPhone("");
    setDescription("");
    setImage("");
    fetchProducts();
    alert("Product added successfully! It is now live on the marketplace.");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 sm:p-12 rounded-[2.5rem] shadow-xl border border-[#EBE6DD] w-full max-w-md text-center">
          <Shield className="w-20 h-20 text-green-700 mx-auto mb-6 bg-green-50 p-4 rounded-full" />
          <h1 className="text-3xl font-black text-[#1A2E1A] mb-8 tracking-tight">
            System Admin
          </h1>
          <form onSubmit={handleLogin} className="flex flex-col gap-5">
            <input
              type="password"
              placeholder="Enter Access Key"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-50 border-2 border-green-700/20 text-green-900 rounded-xl py-4 px-4 focus:outline-none focus:border-green-700 focus:ring-4 focus:ring-green-700/10 transition-all font-bold text-center tracking-widest text-lg"
            />
            <button
              type="submit"
              className="w-full bg-green-700 hover:bg-green-800 text-white font-extrabold text-lg py-4 rounded-xl transition-all shadow-md hover:shadow-lg uppercase tracking-wider"
            >
              Unlock Terminal
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen pt-8 pb-16 px-4 max-w-6xl mx-auto w-full">
      <div className="flex items-center justify-between mb-10 pb-6 border-b border-[#EBE6DD]">
        <div className="flex items-center gap-3">
          <div className="bg-green-100 p-2.5 rounded-xl hidden sm:block">
            <Store className="w-8 h-8 text-green-700" />
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-[#1A2E1A] tracking-tight">
            Mandi Control Panel
          </h1>
        </div>
        <button
          onClick={() => setIsAuthenticated(false)}
          className="bg-red-50 border border-red-200 text-red-700 px-5 sm:px-8 py-2.5 rounded-full font-bold hover:bg-red-600 hover:text-white transition-colors shadow-sm text-sm sm:text-base"
        >
          Lock Terminal
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* Add Product Form */}
        <div className="lg:col-span-3 bg-white rounded-[2rem] p-6 sm:p-8 shadow-sm border border-[#EBE6DD]">
          <h2 className="text-2xl font-extrabold text-[#1A2E1A] mb-8 flex items-center gap-2">
            <Plus className="w-6 h-6 text-green-700" /> Create Live Listing
          </h2>
          <form onSubmit={handleAddProduct} className="flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-5">
              <div className="col-span-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1 mb-1 block">
                  Produce Name
                </label>
                <input
                  required
                  placeholder="e.g. Organic Red Tomatoes"
                  value={name}
                  onChange={(v) => setName(v.target.value)}
                  className="w-full border-2 rounded-xl p-3.5 focus:border-green-700 outline-none font-bold text-green-950 bg-gray-50/50"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1 mb-1 block">
                  Price (₹)
                </label>
                <input
                  required
                  placeholder="e.g. 45"
                  type="number"
                  value={price}
                  onChange={(v) => setPrice(v.target.value)}
                  className="w-full border-2 rounded-xl p-3.5 focus:border-green-700 outline-none font-bold text-green-950 bg-gray-50/50"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1 mb-1 block">
                  Unit
                </label>
                <input
                  required
                  placeholder="e.g. kg or box"
                  value={unit}
                  onChange={(v) => setUnit(v.target.value)}
                  className="w-full border-2 rounded-xl p-3.5 focus:border-green-700 outline-none font-bold text-green-950 bg-gray-50/50"
                />
              </div>

              <div className="col-span-2 pt-4 border-t border-gray-100 mt-2">
                <h3 className="text-sm font-extrabold text-[#1A2E1A] mb-4 uppercase tracking-wider">
                  Farmer Details
                </h3>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1 mb-1 block">
                  Full Name
                </label>
                <input
                  required
                  placeholder="e.g. Ramesh Singh"
                  value={farmerName}
                  onChange={(v) => setFarmerName(v.target.value)}
                  className="w-full border-2 rounded-xl p-3.5 focus:border-green-700 outline-none font-bold text-green-950 bg-gray-50/50"
                />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1 mb-1 block">
                  Contact Phone
                </label>
                <input
                  required
                  placeholder="e.g. +919876543210"
                  value={phone}
                  onChange={(v) => setPhone(v.target.value)}
                  className="w-full border-2 rounded-xl p-3.5 focus:border-green-700 outline-none font-bold text-green-950 bg-gray-50/50"
                />
              </div>
              <div className="col-span-1">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1 mb-1 block">
                  Village
                </label>
                <input
                  required
                  placeholder="Village Name"
                  value={village}
                  onChange={(v) => setVillage(v.target.value)}
                  className="w-full border-2 rounded-xl p-3.5 focus:border-green-700 outline-none font-bold text-green-950 bg-gray-50/50"
                />
              </div>
              <div className="col-span-1">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1 mb-1 block">
                  District
                </label>
                <input
                  required
                  placeholder="District Name"
                  value={district}
                  onChange={(v) => setDistrict(v.target.value)}
                  className="w-full border-2 rounded-xl p-3.5 focus:border-green-700 outline-none font-bold text-green-950 bg-gray-50/50"
                />
              </div>

              <div className="col-span-2 pt-4 border-t border-gray-100 mt-2">
                <h3 className="text-sm font-extrabold text-[#1A2E1A] mb-4 uppercase tracking-wider">
                  Media & Info
                </h3>
              </div>

              <div className="col-span-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1 mb-1 block">
                  Image Link (Optional)
                </label>
                <input
                  placeholder="https:// images.unsplash.com/..."
                  value={image}
                  onChange={(v) => setImage(v.target.value)}
                  className="w-full border-2 rounded-xl p-3.5 focus:border-green-700 outline-none font-bold text-green-950 bg-gray-50/50"
                />
              </div>
              <div className="col-span-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1 mb-1 block">
                  Product Description
                </label>
                <textarea
                  required
                  placeholder="Write a short description to entice buyers..."
                  value={description}
                  onChange={(v) => setDescription(v.target.value)}
                  rows={3}
                  className="w-full border-2 rounded-xl p-3.5 focus:border-green-700 outline-none font-medium resize-none bg-gray-50/50"
                ></textarea>
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 bg-green-700 hover:bg-green-800 text-white font-extrabold py-5 rounded-2xl shadow-[0_8px_30px_rgb(21,128,61,0.2)] transition-all text-lg hover:-translate-y-1"
            >
              Publish Listing to Marketplace
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="bg-green-50 rounded-[2rem] p-6 sm:p-8 flex flex-col flex-grow h-full border border-green-200">
            <h2 className="text-2xl font-extrabold text-[#1A2E1A] mb-6 flex items-center gap-2">
              <Info className="w-6 h-6 text-green-700" /> Active Inventory
            </h2>
            <div className="flex flex-col gap-3 max-h-[800px] overflow-y-auto pr-1">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white border text-sm border-green-200/50 rounded-2xl p-4 flex items-center gap-4 shadow-sm hover:border-green-400 transition-colors"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0 shadow-sm"
                  />
                  <div className="flex flex-col flex-grow">
                    <span className="font-extrabold text-green-950 truncate max-w-[130px] ">
                      {product.name}
                    </span>
                    <span className="text-gray-500 font-bold text-xs mt-0.5">
                      ₹{product.price}/{product.unit} • {product.farmerName}
                    </span>
                  </div>
                  <button
                    onClick={() => handleDelete(product.id)}
                    title="Remove Listing"
                    className="bg-red-50 text-red-600 p-3 rounded-xl hover:bg-red-600 hover:text-white transition-colors"
                  >
                    <Trash2 className="w-5 h-5 fill-current" />
                  </button>
                </div>
              ))}
              {products.length === 0 && (
                <p className="text-center text-green-800/60 font-bold py-10 border-2 border-dashed border-green-300 rounded-2xl">
                  No active listings.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
