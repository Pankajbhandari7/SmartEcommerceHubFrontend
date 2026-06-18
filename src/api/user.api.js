import axiosInstance from "../services/axiosInstance";

export const getProfile = async() => {
    const response = await axiosInstance.get('/auth/profile');
    return response.data;
};

export const updateProfile = async(userData) =>{
    const response  = await axiosInstance.put('/auth/profile', userData);
    return response.data;
};

