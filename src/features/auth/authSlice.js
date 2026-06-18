import {createSlice, createAsyncThunk,} from '@reduxjs/toolkit';

import authService from './authService';

const initialState = {
    user: JSON.parse(localStorage.getItem('user'))||null,
    token: localStorage.getItem('token'),
    loading: false,
    error: null,
};
export const register = createAsyncThunk('auth/register', async(userData, thunkAPI) => {
    try {
        return await authService.registerUser(userData);
    }
   catch (error) {
  console.log(error.response?.data);

  return thunkAPI.rejectWithValue(
    error.response?.data?.message
  );
}
});

export const login = createAsyncThunk('auth/login', async(userData, thunkAPI)=>{
    try{
        return await authService.loginUser(userData);
    }
    catch(error){
        return thunkAPI.rejectWithValue(error.response?.data?.message);
    }
});

export const fetchProfile = createAsyncThunk('auth/profile', async(_, thunkAPI) => {
    try {
        return await authService.getProfile();
    }
    catch(error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message);
    }
});

const authSlice = createSlice({
    name:"auth",
    initialState,
    reducers: {
        logout: (state) => {
            state.user = null;
            state.token = null;

            localStorage.removeItem('token');
            localStorage.removeItem('user');
        },
    },
    extraReducers: (builder)=>{
        builder
        .addCase(register.pending,  (state)=>{
            state.loading = true;
        })
        .addCase(register.fulfilled,  (state, action) => {
           state.loading = false;
        })
        .addCase(register.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        })
        .addCase(login.pending, (state)=> {
            state.loading = true;
        })
        .addCase(login.fulfilled, (state, action) => {
            state.loading = false;
            state.user = action.payload.user;
            state.token = action.payload.token;

            localStorage.setItem('token', action.payload.token);
            localStorage.setItem('user', JSON.stringify(action.payload.user));
            console.log(action.payload.user);
        })
        .addCase(login.rejected, (state, action)=> {
            state.loading = false;
            state.error = action.payload;
        })
       .addCase(fetchProfile.fulfilled, (state,action)=>{
        state.user = action.payload.user;
       });
    },
});

export const {logout} = authSlice.actions;
export default authSlice.reducer;