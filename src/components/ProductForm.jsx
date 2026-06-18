import { useState } from "react";
import UploadImage from "./UploadImage";

function ProductForm ({submitHandler, initialData = {}, }) {
    const [name, setName] = useState(initialData.name|| "");
    const [price, setPrice] = useState(initialData.price || "");
    const [stock, setStock] = useState(initialData.stock ||"");
    const [description, setDescription] = useState(initialData.description||"");
    const [image, setImage] = useState(initialData.image||"");

    const handleSubmit = (e)=> {
        e.preventDefault();
 console.log({
    name,
    description,
    price,
    stock,
    image,
  });
        submitHandler({  name, description,  price,  stock, image:image?[image]:[],  });
    }
        return (
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                    <input 
                        type='text'  
                        placeholder="e.g. Premium Wireless Headphones" 
                        value={name} 
                        onChange={(e)=>setName(e.target.value)} 
                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors shadow-sm outline-none"
                    />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
                        <input 
                            type="number"  
                            placeholder="0.00" 
                            value={price} 
                            onChange={(e)=>setPrice(e.target.value)} 
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors shadow-sm outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Stock Quantity</label>
                        <input 
                            type="number" 
                            placeholder="0" 
                            value={stock} 
                            onChange={(e)=>setStock(e.target.value)} 
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors shadow-sm outline-none"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea 
                        placeholder="Detailed product description..." 
                        value={description} 
                        onChange={(e)=>setDescription(e.target.value)} 
                        rows="4"
                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors shadow-sm outline-none resize-none"
                    />
                </div>
                
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Product Image</label>
                    <div className="p-4 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                        <UploadImage onUpload={setImage} />
                    </div>
                    {image && (
                        <div className="mt-4 relative inline-block">
                            <img src={image} alt="Product Preview" className="h-32 w-32 object-cover rounded-xl border border-gray-200 shadow-sm" />
                            <div className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full p-1 shadow-sm">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                            </div>
                        </div>
                    )}
                </div>

                <div className="pt-4 border-t border-gray-100">
                    <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors">
                        Save Product
                    </button>
                </div>
            </form>
        );
    }



export default ProductForm;