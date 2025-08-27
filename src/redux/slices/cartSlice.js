import { createSlice } from "@reduxjs/toolkit"


const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        items: []
    },
    reducers: {
        //add to cart
        addToCart(state, action) {
            let product = action.payload
            let existingProduct = state.items.find((item) => item.id == product.id)
            if (existingProduct) {
                alert("Product already exist")
            }
            else {
                state.items.push({ ...product, quantity: 1, totalPrice: product.price })
                alert("Product added to cart")
            }
        },
        removeFromCart(state, action) {
            const productId = action.payload
            return { ...state, items: state.items.filter((data) => data.id !== productId) }
        },
        incrementCart(state,action){
            //data comes from payload
            let product = action.payload
            console.log(product);

            let existingProduct=state.items.find((item)=>item.id==product.id)
            if(existingProduct){
                existingProduct.quantity+=1
                existingProduct.totalPrice=existingProduct.quantity*existingProduct.price
            }
            
        },
        decrementCart(state,action){
            const product = action.payload
            console.log(product);

            let existingProduct=state.items.find((item)=>item.id==product.id)
            if(existingProduct && existingProduct.quantity>1){
               existingProduct.quantity-=1
               existingProduct.totalPrice=existingProduct.quantity*existingProduct.price
            }
            
        },
        clearCart(state){
            state.items=[]
        }
    }
})
export const { addToCart, removeFromCart, incrementCart, decrementCart, clearCart} = cartSlice.actions
export default cartSlice.reducer