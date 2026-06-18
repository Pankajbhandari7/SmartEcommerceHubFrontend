import axiosInstance from "../services/axiosInstance";

export const getUsers = async() => {
    const response = await axiosInstance.get('/auth/users');
    return response.data;
};

export const getProducts = async() => {
    const response = await axiosInstance.get('/products');
    return response.data;
};

export const deleteProduct = async(id)=> {
    const response = await axiosInstance.delete(`/products/${id}`);
    return response.data;
};
export const getOrders  = async () => {
    const response  = await axiosInstance.get('/orders/admin/all');
    return response.data;
};

export const createProduct = async(productData) => {
    const response = await axiosInstance.post('/products', productData);
    return response.data;
}

export const updateProduct = async(id, productData) => {
    const response  = await axiosInstance.put(`/products/${id}`, productData);
    return response.data;
}

export const getStats = async () => {
  const res = await axiosInstance.get("/admin/stats");
  return res.data;
};

export const getRevenue = async () => {
  const res = await axiosInstance.get("/admin/revenue");
  return res.data;
};