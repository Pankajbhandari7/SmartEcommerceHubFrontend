import { useParams, useNavigate } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { updateProduct } from "../api/admin.api";


function EditProduct() { 
    const {id} = useParams();

    const navigate = useNavigate();

    const submitHandler = async(data)=> {
        await updateProduct(id, data);
        navigate('/admin/products');
    };
    return (
        <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Edit Product</h1>
                <button onClick={() => navigate('/admin/products')} className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
                    &larr; Back to Products
                </button>
            </div>
            
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <ProductForm submitHandler={submitHandler} />
            </div>
        </div>
    );
}
export default EditProduct;