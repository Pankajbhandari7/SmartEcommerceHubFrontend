import axiosInstance from "../services/axiosInstance";

export const getMessage = async(userId) => {
    const res = await axiosInstance.get(`/chat/$userId`);
    return res.data;
};