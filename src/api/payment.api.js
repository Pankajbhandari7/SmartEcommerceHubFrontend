// import axiosInstance from "../services/axiosInstance";

// export const createPaymentOrder = async(amount, orderId) => {

//     const response = await axiosInstance.post('/payment/create-order', {
//         amount,
//         orderId
//     });
//     return response.data;
// };

// export const verifyPayment = async (paymentData) => {
//     const response = await axiosInstance.post('/payment/verify', paymentData);
//     return response.data;
// };


import axiosInstance from "../services/axiosInstance";

export const createPaymentOrder = async (data) => {
  const res = await axiosInstance.post("/payment/create-order", data );
  return res.data;
};

export const verifyPayment = async (data) => {
  const res = await axiosInstance.post("/payment/verify", data);
  return res.data;
};