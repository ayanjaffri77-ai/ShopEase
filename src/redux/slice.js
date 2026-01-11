import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    // value: 0,
    items: localStorage.getItem("cartItems") ? JSON.parse(localStorage.getItem("cartItems")) : []
};

const addToCart = createSlice({
    name: "cart",
    initialState,
    reducers: {
        // addCount: (state) => {
        //     state.value += 1;
        // },

        addItems: (state, action) => {
            state.items.push(action.payload);
            // console.log(action.payload)
            localStorage.setItem("cartItems", JSON.stringify(state.items));
        },

        // decrementCount: (state) => {
        //     if(state.value == 0){
        //         state.value = 0;
        //     }else{
        //         state.value -= 1;
        //     }
        // },

        clearAllItems: (state) => {
            state.items = [];
        },

        removeItems: (state, action) => {
            const cartData = state.items.filter(items => items.id !== action.payload.id);
            state.items = cartData;
            localStorage.setItem("cartItems", JSON.stringify(state.items));
        }

    }
})

export const { addCount, decrementCount, addItems, removeItems, clearAllItems } = addToCart.actions;
export default addToCart.reducer;