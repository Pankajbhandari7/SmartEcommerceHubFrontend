import axiosInstance from "../services/axiosInstance";

export const uploadImage = async(file) => {
    const formData = new FormData();
    formData.append('image', file);

    const response = await axiosInstance.post('/upload/image', formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
    return response.data;
};