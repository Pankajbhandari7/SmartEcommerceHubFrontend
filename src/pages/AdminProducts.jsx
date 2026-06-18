import { useState, useEffect, } from "react";

import {getProducts, deleteProduct,} from '../api/admin.api';
import { Link } from "react-router-dom";

function AdminProducts() {
    const [products, setProducts] = useState([]);

    const loadProducts = async() => {
        const data = await getProducts();

        setProducts(data.products);
    };


useEffect(()=> {
    loadProducts();
},[]);

const deleteHandler = async(id) => {
    await deleteProduct(id);
    loadProducts();
};

return (
    <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Products Management</h1>
            <Link to="/admin/products/add" className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm transition-colors">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                Add Product
            </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left whitespace-nowrap">
                    <thead>
                        <tr className="bg-gray-50/50 border-b border-gray-100 text-gray-500 font-medium uppercase tracking-wider text-xs">
                            <th scope="col" className="px-6 py-4">Product Name</th>
                            <th scope="col" className="px-6 py-4">Price</th>
                            <th scope="col" className="px-6 py-4">Stock</th>
                            <th scope="col" className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {products.map((product) => (
                            <tr key={product._id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center">
                                        {product.image ? (
                                            <img src={product.image} alt={product.name} className="h-10 w-10 rounded-lg object-cover border border-gray-200 mr-3" />
                                        ) : (
                                            <div className="h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center border border-gray-200 mr-3">
                                                <svg className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                            </div>
                                        )}
                                        <span className="font-semibold text-gray-900">{product.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 font-medium text-gray-900">
                                    ₹{product.price?.toLocaleString('en-IN') || product.price}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${product.stock > 10 ? 'bg-green-100 text-green-800' : product.stock > 0 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                                        {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right space-x-3">
                                    <Link to={`/admin/products/edit/${product._id}`} className="inline-flex items-center px-3 py-1.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 font-medium rounded-lg transition-colors">
                                        Edit
                                    </Link>
                                    <button onClick={() => deleteHandler(product._id)} className="inline-flex items-center px-3 py-1.5 bg-red-50 text-red-700 hover:bg-red-100 font-medium rounded-lg transition-colors">
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {products.length === 0 && (
                            <tr>
                                <td colSpan="4" className="px-6 py-12 text-center text-gray-500">
                                    No products found. Add your first product!
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
)
}

export default AdminProducts;