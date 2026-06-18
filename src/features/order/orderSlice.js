import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import * as orderApi from "../../api/order.api";

export const createNewOrder = createAsyncThunk('order/create' , async(orderData, thunkAPI)=>{
    try {
        return await orderApi.createOrder(orderData);
    }
    catch(error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message);
    }
});

const orderSlice = createSlice({
    name:"order",
    initialState:{
        loading:false,
        order:null,
        error:null,
    },
    reducers:{},
    extraReducers:(builder)=> {
        builder

        .addCase(createNewOrder.pending, (state)=>{
            state.loading = true;
        })
        .addCase(createNewOrder.fulfilled, (state, action)=> {
            state.loading = false;
            state.order = action.payload;
        })

        .addCase(createNewOrder.rejected, (state, action)=> {
            state.loading = false;
            state.error = action.payload;
        });
    },
});
export default orderSlice.reducer;