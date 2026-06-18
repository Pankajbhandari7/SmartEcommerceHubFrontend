import ProductForm from "../components/ProductForm";
import { createProduct } from "../api/admin.api";
import { useNavigate } from "react-router-dom";


function AddProduct() {
    const navigate = useNavigate();

    const submitHandler = async(data)=> {
        await createProduct(data);
        navigate('/admin/products');
    };
    return(
        <div>
            <h1>Add Products</h1>
            <ProductForm submitHandler={submitHandler} />

        </div>
    );
}
export default AddProduct;