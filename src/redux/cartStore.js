import { configureStore } from "@reduxjs/toolkit";
import wishlistSlice from '../redux/slices/wishlistSlice'
import cartSlice from '../redux/slices/cartSlice'
export const cartStore = configureStore({
    reducer:{
      WishlistReducer : wishlistSlice,
      cartReducer: cartSlice
    }
})