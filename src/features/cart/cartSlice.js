import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    cartItems: JSON.parse(localStorage.getItem('cart')) || [],
};

const saveToLocalStorage = (items)=> {
    localStorage.setItem('cart',JSON.stringify(items));
};

const cartSlice = createSlice({
    name:'cart',
    initialState,
    reducers: {
        addToCart : (state, action) => {
            const item = action.payload;

            const existItem = state.cartItems.find((x)=> x._id===item._id);

            if(existItem){
                existItem.qty+=1;
            }
            else{
                state.cartItems.push({...item, qty:1});
            }
            saveToLocalStorage(state.cartItems);
        },

        removeFromCart: (state, action)=> {
            state.cartItems = state.cartItems.filter((x)=>x._id !==action.payload);
            saveToLocalStorage(state.cartItems);
        },
       increaseQty: (state, action)=> {
        const item = state.cartItems.find((x)=>x._id === action.payload);
        if(item) item.qty += 1;
        saveToLocalStorage(state.cartItems);
       },
       decreaseQty: (state, action) =>{
        const item = state.cartItems.find((x)=>x._id === action.payload);
        if(item && item.qty>1){
            item.qty -=1;
        }
        saveToLocalStorage(state.cartItems);
       },
       clearCart:(state)=>{
        state.cartItems = [];
        saveToLocalStorage([]);
       },
    },
});

export const {addToCart, removeFromCart, increaseQty, decreaseQty, clearCart} = cartSlice.actions;
export default cartSlice.reducer;