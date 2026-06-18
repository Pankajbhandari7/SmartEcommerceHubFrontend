import axiosInstance from "../services/axiosInstance";

// Get all products
export const getProducts = async () => {
    const res = await axiosInstance.get('/products');
    return res.data;
};

//get single products

export const getProductById = async(id)=>{
    const res= await axiosInstance.get(`/products/${id}`);
    return res.data;
};

//add review

export const addReview = async (id, reviewData) =>{
    const res = await axiosInstance.post(`/products/${id}/review`, reviewData);
    return res.data
};

