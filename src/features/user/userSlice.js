import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as userApi from "../../api/user.api";

export const fetchProfile = createAsyncThunk('user/profile', async(_, thunkAPI)=>{
   try {
    return await userApi.getProfile();
   }  
   catch(error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message);
   }
});

export const updateUserProfile = createAsyncThunk('user/update', async(data, thunkAPI)=> {
    try{
     return await userApi.updateProfile(data);
    }
    catch(error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message);
    }
});

const userSlice = createSlice({
    name: "user",
    initialState: {
        profile: null,
        loading:false,
        error:null,      
    },
    reducers: {},
    extraReducers: (builder)=> {
        builder
        .addCase(fetchProfile.pending, (state)=>{
            state.loading = true;
        })
        .addCase(fetchProfile.fulfilled, (state, action)=> {
            state.loading = false;
            state.profile = action.payload.user;
        })
        .addCase(fetchProfile.rejected, (state, action)=> {
            state.profile = action.payload.user;
        });
    },
});

export default userSlice.reducer;