import { useState, useEffect } from "react";
import { getProducts } from "../api/product.api";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";

function Home() {
    const [products, setProducts] = useState([]);
    const [loading, setloading] = useState(true);

  useEffect(()=>{
    const fetchProducts = async()=>{
        try{
            const data = await getProducts();
            setProducts(data.products);
        }
        catch(error){
            console.log(error);
        }
        finally{
            setloading(false);
        }
    };
    fetchProducts();
  }, [] );

  if(loading) return (
      <div className="flex justify-center items-center min-h-[calc(100vh-64px)] bg-gray-50">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-100 border-t-indigo-600"></div>
      </div>
  );

  return(
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
            
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-indigo-800 to-purple-600 rounded-[2.5rem] overflow-hidden mb-16 shadow-2xl relative">
                {/* Abstract background shapes */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
                    <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white blur-3xl"></div>
                    <div className="absolute bottom-0 left-10 w-72 h-72 rounded-full bg-indigo-400 blur-3xl"></div>
                </div>
                
                <div className="relative px-6 py-16 sm:px-16 sm:py-24 lg:px-20 text-center md:text-left md:flex md:items-center md:justify-between z-10">
                    <div className="md:w-1/2">
                        <span className="inline-block py-1 px-3 rounded-full bg-indigo-900/50 text-indigo-100 text-sm font-semibold tracking-wide mb-4 border border-indigo-500/30">NEW ARRIVALS</span>
                        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl mb-6 leading-tight">
                            Elevate Your <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-400">Shopping</span> Experience
                        </h1>
                        <p className="max-w-lg text-lg sm:text-xl text-indigo-100 mx-auto md:mx-0 mb-10 leading-relaxed">
                            Discover our premium collection of curated products. Fast shipping, secure payments, and 24/7 support.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                            <a href="#products" className="inline-block bg-white rounded-full px-8 py-4 text-base font-bold text-indigo-700 hover:bg-indigo-50 hover:shadow-lg hover:-translate-y-1 transition-all text-center">
                                Shop Collection
                            </a>
                            <Link to="/profile" className="inline-block bg-indigo-600/30 border border-indigo-400/30 rounded-full px-8 py-4 text-base font-bold text-white hover:bg-indigo-600/50 transition-all text-center backdrop-blur-sm">
                                View Profile
                            </Link>
                        </div>
                    </div>
                    
                    <div className="hidden md:block md:w-5/12 lg:w-1/3">
                        <div className="grid grid-cols-2 gap-4 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                            <div className="bg-white/10 backdrop-blur-md h-32 rounded-2xl flex flex-col items-center justify-center text-white border border-white/10 shadow-xl hover:bg-white/20 transition-colors">
                                <svg className="w-8 h-8 mb-2 text-yellow-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                                <span className="font-bold">Fast Delivery</span>
                            </div>
                            <div className="bg-gradient-to-br from-indigo-500/40 to-purple-500/40 backdrop-blur-md h-32 rounded-2xl flex flex-col items-center justify-center text-white border border-white/10 shadow-xl mt-8 hover:from-indigo-500/60 hover:to-purple-500/60 transition-colors">
                                <svg className="w-8 h-8 mb-2 text-pink-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path></svg>
                                <span className="font-bold">Premium Quality</span>
                            </div>
                            <div className="bg-gradient-to-bl from-purple-500/40 to-pink-500/40 backdrop-blur-md h-32 rounded-2xl flex flex-col items-center justify-center text-white border border-white/10 shadow-xl hover:from-purple-500/60 hover:to-pink-500/60 transition-colors">
                                <svg className="w-8 h-8 mb-2 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                                <span className="font-bold">24/7 Support</span>
                            </div>
                            <div className="bg-white/10 backdrop-blur-md h-32 rounded-2xl flex flex-col items-center justify-center text-white border border-white/10 shadow-xl mt-8 hover:bg-white/20 transition-colors">
                                <svg className="w-8 h-8 mb-2 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                <span className="font-bold">Easy Returns</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Products Section */}
            <div id="products" className="scroll-mt-24">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10 gap-4">
                    <div>
                        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight relative inline-block">
                            Trending Products
                            <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-indigo-600 rounded-full"></span>
                        </h2>
                        <p className="mt-4 text-gray-500">Handpicked items tailored specifically for you.</p>
                    </div>
                </div>
                
                {products.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100">
                        <svg className="mx-auto h-16 w-16 text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                        <p className="text-gray-500 text-lg font-medium">No products available at the moment.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {products.map((p)=>(
                            <ProductCard key={p._id} product={p} />
                        ))}
                    </div>
                )}
            </div>

            {/* Features Highlights Section */}
            <div className="mt-24 pt-16 border-t border-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    <div className="text-center bg-white p-8 rounded-3xl shadow-sm border border-gray-50 hover:shadow-md transition-shadow">
                        <div className="mx-auto w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 transform -rotate-3">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path></svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Free Shipping</h3>
                        <p className="text-gray-500 leading-relaxed">Enjoy free and fast delivery to your doorstep on all orders above ₹999. Track your package in real-time.</p>
                    </div>
                    
                    <div className="text-center bg-white p-8 rounded-3xl shadow-sm border border-gray-50 hover:shadow-md transition-shadow">
                        <div className="mx-auto w-16 h-16 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6 transform rotate-3">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Secure Payments</h3>
                        <p className="text-gray-500 leading-relaxed">Your transactions are 100% protected. We use advanced Razorpay encryption to keep your data safe.</p>
                    </div>
                    
                    <div className="text-center bg-white p-8 rounded-3xl shadow-sm border border-gray-50 hover:shadow-md transition-shadow">
                        <div className="mx-auto w-16 h-16 bg-pink-50 text-pink-600 rounded-2xl flex items-center justify-center mb-6 transform -rotate-3">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Easy Returns</h3>
                        <p className="text-gray-500 leading-relaxed">Not completely satisfied with your purchase? Return items within 30 days for a hassle-free full refund.</p>
                    </div>
                </div>
            </div>
            
        </div>
    </div>
  );
}

export default Home;