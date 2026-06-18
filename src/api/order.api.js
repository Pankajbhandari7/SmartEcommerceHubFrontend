import axiosInstance from "../services/axiosInstance";

export const createOrder = async (orderData) => {
    const response = await axiosInstance.post('/orders', orderData);
    return response.data;
};

export const getMyOrders = async()=>{
    const response = await axiosInstance.get('/auth/my-orders');
    return response.data;
};

export const getOrderById = async(id)=> {
 const response = await axiosInstance.get(`/orders/${id}`);
 return response.data;
};