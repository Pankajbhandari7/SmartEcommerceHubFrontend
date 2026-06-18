import axiosInstance from "../services/axiosInstance";

export const addReview = async(productId, reviewData) => {
  const response = await axiosInstance.post(`/products/${productId}/reviews`, reviewData);
    return response.data;
};

export const getReviews = async(productId) => {
    const response = await axiosInstance.get(`/products/${productId}/reviews`);
    return response.data;
};

export const deleteReview = async(reviewId) => {
    const response = await axiosInstance.delete(`/products/reviews/${reviewId}`);
    return response.data;
};
