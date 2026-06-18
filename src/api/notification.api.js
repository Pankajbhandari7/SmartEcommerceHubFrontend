import axiosInstance from "../services/axiosInstance";

export const getNotications = async() => {
    const res = await axiosInstance.get('/notifications');
    return res.data;
}

export const markAsRead = async(id) => {
    const res = await axiosInstance.put(`/notifications/${id}/read`);
    return res.data;
}